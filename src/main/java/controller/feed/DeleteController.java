package controller.feed;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import controller.Controller;
import model.dao.PostManager;
import util.SessionUtil;

public class DeleteController implements Controller {

    @Override
    public String execute(HttpServletRequest request, HttpServletResponse response) throws Exception {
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