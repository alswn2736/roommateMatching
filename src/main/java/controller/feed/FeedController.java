package controller.feed;

import java.util.List;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import controller.Controller;
import model.dto.PostDTO;
import model.service.feed.PostManager;
import util.SessionUtil;

public class FeedController implements Controller {
    
    @Override
    public String execute(HttpServletRequest request, HttpServletResponse response) throws Exception {
        // 로그인 여부 확인
        if (!SessionUtil.isLogin(request)) {
            return "redirect:/app/login";
        }
        
        PostManager manager = PostManager.getInstance();
        
        //feed 필터 조건
        String keyword = request.getParameter("keyword");
        String[] smoking = request.getParameterValues("smoking");
        String[] sleepTime = request.getParameterValues("sleepTime");
        String[] sensitivity = request.getParameterValues("sensitivity");
        String airCon = request.getParameter("airCon");
        String clean = request.getParameter("clean");
        String sort = request.getParameter("sort");
        
        // 필터 조건에 맞는 게시글 조회
        List<PostDTO> postList = manager.findPostList(keyword, smoking, sleepTime, sensitivity, airCon, clean, sort);
        request.setAttribute("postList", postList);
        request.setAttribute("postCount", postList.size());
        request.setAttribute("loginMember", request.getSession().getAttribute("loginMember"));
        
        return "/views/feed/feed.jsp";
    }
}
