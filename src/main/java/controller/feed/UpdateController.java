package controller.feed;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import controller.Controller;
import model.dto.PostDTO;
import model.service.feed.PostManager;
import util.SessionUtil;

public class UpdateController implements Controller {

    @Override
    public String execute(HttpServletRequest request, HttpServletResponse response) throws Exception {
        // 로그인 여부 확인
        if (!SessionUtil.isLogin(request)) {
            return "redirect:/app/login";
        }
        
        request.setCharacterEncoding("UTF-8");
        
        if (request.getMethod().equalsIgnoreCase("POST")) {
            
            PostDTO post = new PostDTO();
            
            post.setPostId(Integer.parseInt(request.getParameter("postId")));
            
            // 로그인한 사용자의 학번
            int studentId = SessionUtil.getLoginStudentId(request);
            post.setWriterId(studentId);
            
            post.setTitle(request.getParameter("title"));
            
            String roomType = request.getParameter("roomType");
            post.setRoomType(roomType);
            
            if ("DOUBLE".equals(roomType)) {
                post.setCapacity(1);
            } else if ("QUAD".equals(roomType)) {
                post.setCapacity(3);
            }
            
            // 생활 습관 기본값
            post.setKwSmoking(null);
            post.setKwSleepTime(null);
            post.setKwSensitivity(null);
            post.setKwAirCon(null);
            post.setKwClean(null);

            // 수면 패턴
            String sleepTime = request.getParameter("sleepTime");

            if ("아침형".equals(sleepTime)) {
                post.setKwSleepTime("M");
            } else if ("저녁형".equals(sleepTime)) {
                post.setKwSleepTime("E");
            }

            // 흡연 여부
            String smoking = request.getParameter("smoking");

            if ("비흡연자".equals(smoking)) {
                post.setKwSmoking("N");
            } else if ("흡연 선호".equals(smoking)) {
                post.setKwSmoking("Y");
            }

            // 성향
            String sensitivity = request.getParameter("sensitivity");

            if ("조용한 편".equals(sensitivity)) {
                post.setKwSensitivity("Q");
            } else if ("사교적".equals(sensitivity)) {
                post.setKwSensitivity("S");
            }

            // 기타 습관
            String[] habits = request.getParameterValues("habits");

            if (habits != null) {
                for (String habit : habits) {
                    if ("에어컨 빵빵".equals(habit)) {
                        post.setKwAirCon("Y");
                    } else if ("위생청결 철저".equals(habit)) {
                        post.setKwClean("Y");
                    }
                }
            }
            
            post.setStatus("Y");
            post.setContent(request.getParameter("description"));
            
            PostManager manager = PostManager.getInstance();
            manager.updatePost(post);
        }
        
        return "redirect:/app/feed";
    }
}