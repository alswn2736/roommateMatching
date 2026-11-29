
package controller.feed;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import controller.Controller;
import model.dto.ApplyDTO;
import model.service.feed.ApplyManager;
import util.SessionUtil;

public class ApplyController implements Controller {

    @Override
    public String execute(HttpServletRequest request, HttpServletResponse response) throws Exception {
        // 로그인 여부 확인
        if (!SessionUtil.isLogin(request)) {
            return "redirect:/app/login";
        }
        
        request.setCharacterEncoding("UTF-8");
        
        if (request.getMethod().equalsIgnoreCase("POST")) {
            ApplyDTO apply = new ApplyDTO();
            
            int studentId = SessionUtil.getLoginStudentId(request);
            apply.setApplicantId(studentId);
            
            apply.setPostId(Integer.parseInt(request.getParameter("postId")));
            apply.setIntroduction(request.getParameter("introduction"));
            
            ApplyManager manager = ApplyManager.getInstance();
            
            try {
                manager.createApply(apply);
                request.getSession().setAttribute("applyMessage", "신청이 완료되었습니다.");
            } catch (IllegalArgumentException e) {
                request.getSession().setAttribute("applyMessage", e.getMessage());
            }
        }
        
        return "redirect:/app/feed";
    }
}
