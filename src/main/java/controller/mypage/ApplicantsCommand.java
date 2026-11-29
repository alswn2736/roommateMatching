package controller.mypage;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

/** GET /mypage/applicants : 내 모집글별 신청자 관리 화면 */
public class ApplicantsCommand extends MyPageCommand {

    @Override
    public String execute(HttpServletRequest request, HttpServletResponse response) throws Exception {
        if (loadMe(request) == null) {
            return "redirect:" + LOGIN_PAGE;
        }
        request.setAttribute("myPosts", service.getMyPosts(loginId(request)));
        // 내가 다른 글에 보낸 신청 (작성자와의 채팅을 신청자도 볼 수 있도록)
        request.setAttribute("myApplications", service.getMyApplications(loginId(request)));
        request.setAttribute("menu", "applicants");
        return "/views/mypage/applicants.jsp";
    }
}
