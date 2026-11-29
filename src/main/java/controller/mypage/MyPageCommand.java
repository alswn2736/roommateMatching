package controller.mypage;

import java.io.IOException;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;

import controller.Command;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import model.domain.User;
import model.dto.UserDTO;
import model.dto.mypage.ProfileView;
import model.service.MyPageService;
import model.service.UserNotFoundException;
import util.JsonUtil;
import util.SessionUtil;

/** 마이페이지 Command 공통 기능 */
public abstract class MyPageCommand implements Command {

    protected static final String FLASH = "mypageFlash";
    protected static final String LOGIN_PAGE = "/app/login"; // auth LoginServlet

    protected final MyPageService service = MyPageService.getInstance();

    /** FrontController 에서 로그인 검사를 하므로 여기서는 항상 값이 있다 */
    protected int loginId(HttpServletRequest request) {
        return SessionUtil.getLoginStudentId(request);
    }

    /**
     * 사이드바 등 모든 마이페이지 화면에서 쓰는 로그인 사용자 정보를 request 의 "me" 로 저장.
     * 세션은 있는데 DB 에 사용자가 없으면(탈퇴 등) null 반환 → 호출한 쪽에서 로그인 화면으로 보낸다.
     */
    protected ProfileView loadMe(HttpServletRequest request) throws SQLException {
        try {
            ProfileView me = service.getMe(loginId(request));
            request.setAttribute("me", me);
            return me;
        } catch (UserNotFoundException e) {
            SessionUtil.logout(request);
            return null;
        }
    }

    /**
     * 프로필이 바뀐 뒤 세션의 로그인 정보(loginMember)를 DB 최신값으로 교체한다.
     * auth 의 User 객체는 값을 바꿀 수 없어서 새로 만들어 넣는다.
     * → 공통 헤더(feed, group 화면 포함)의 사진·닉네임이 다시 로그인하지 않아도 바로 바뀐다.
     */
    protected void refreshLoginUser(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null) {
            return;
        }
        try {
            UserDTO dto = service.findUser(loginId(request));
            if (dto != null) {
                session.setAttribute(SessionUtil.LOGIN_USER, new User(dto));
            }
        } catch (SQLException e) {
            // 세션 갱신 실패는 화면 동작에 치명적이지 않으므로 기록만 남긴다
            e.printStackTrace();
        }
    }

    /** 화면 이동 후 한 번만 보여줄 메시지 (PRG 패턴) */
    protected void setFlash(HttpServletRequest request, String type, String message) {
        Map<String, String> flash = new HashMap<String, String>();
        flash.put("type", type);       // "success" | "error"
        flash.put("message", message);
        request.getSession().setAttribute(FLASH, flash);
    }

    protected void moveFlashToRequest(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session != null) {
            Object flash = session.getAttribute(FLASH);
            if (flash != null) {
                request.setAttribute("flash", flash);
                session.removeAttribute(FLASH);
            }
        }
    }

    protected int intParam(HttpServletRequest request, String name, int defaultValue) {
        String v = request.getParameter(name);
        if (v == null) return defaultValue;
        try {
            return Integer.parseInt(v.trim());
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    protected String json(HttpServletResponse response, boolean ok, String message) throws IOException {
        return json(response, ok, message, null);
    }

    protected String json(HttpServletResponse response, boolean ok, String message, Map<String, Object> extra)
            throws IOException {
        Map<String, Object> body = new HashMap<String, Object>();
        body.put("ok", ok);
        if (message != null) body.put("message", message);
        if (extra != null) body.putAll(extra);
        JsonUtil.send(response, ok ? HttpServletResponse.SC_OK : HttpServletResponse.SC_BAD_REQUEST, body);
        return null;
    }
}
