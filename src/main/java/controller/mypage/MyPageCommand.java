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
import model.dto.ProfileView;
import model.service.MyPageService;
import model.service.UserNotFoundException;
import util.JsonUtil;
import util.SessionUtil;

public abstract class MyPageCommand implements Command {

    protected static final String FLASH = "mypageFlash";
    protected static final String LOGIN_PAGE = "/app/login"; // auth LoginServlet

    protected final MyPageService service = MyPageService.getInstance();

    // FrontController 에서 진행한 로그인 검사 값
    protected int loginId(HttpServletRequest request) {
        return SessionUtil.getLoginStudentId(request);
    }

    // 로그인한 내 정보 = request에서 me로 저장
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

    // 공개범위 바뀐 정보들을 다시 DB에 저장 및 view에 반영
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
    
    // parameter 비어있으면 디폴트값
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
