package controller.feed;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import model.service.feed.PostManager;
import controller.Controller;
import util.SessionUtil;

public class DeleteController implements Controller {

    @Override
    public String execute(HttpServletRequest request, HttpServletResponse response) throws Exception {
        // 로그인 여부 확인
        if (!SessionUtil.isLogin(request)) {
            return "redirect:/app/login";
        }
        
        request.setCharacterEncoding("UTF-8");

        if (request.getMethod().equalsIgnoreCase("POST")) {
            int postId = Integer.parseInt(request.getParameter("postId"));
            
            // 로그인한 사용자의 학번
            int writerId = SessionUtil.getLoginStudentId(request);

            PostManager manager = PostManager.getInstance();
            manager.deletePost(postId, writerId);
        }

        return "redirect:/app/feed";
    }
}