
package controller;

import java.io.IOException;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import util.SessionUtil;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@WebServlet(name="dispatcherServlet", urlPatterns="/app/*", loadOnStartup=1)
public class DispatcherServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private static final Logger logger = LoggerFactory.getLogger(DispatcherServlet.class);
    
    private FeedRequestMapping rm;
       
    @Override
    public void init() throws ServletException {
        rm = new FeedRequestMapping();
        rm.initMapping();
    }
    
    @Override
    protected void service(HttpServletRequest request, HttpServletResponse response)
        throws ServletException, IOException {
        String contextPath = request.getContextPath();
        String servletPath = request.getServletPath();

        if (request.getPathInfo() != null) {
            servletPath += request.getPathInfo();
        }
        
        logger.debug("Session ID: {}, Login: {}",
                request.getSession(false) == null ? "없음" : request.getSession(false).getId(),
                SessionUtil.isLogin(request));
        
        // 피드 관련 요청은 로그인 필요
        if (servletPath.startsWith("/app/feed") && !SessionUtil.isLogin(request)) {
            response.sendRedirect(contextPath + "/app/login");
            return;
        }
        
        // URL 중 servletPath에 대응되는 controller를 구함
        Controller controller = rm.findController(servletPath);
        
        try {
            // controller를 통해 request 처리 후, 이동할 uri를 반환 받음
            String uri = controller.execute(request, response);
            
            if (uri == null) {
                return;
            }
            
            // 반환된 uri에 따라 forwarding 또는 redirection 여부를 결정하고 이동 
            if (uri.startsWith("redirect:")) {
                // redirection 지시
                String targetUri = contextPath + uri.substring("redirect:".length());
                response.sendRedirect(targetUri);   // redirect to url
            } else {
                // forwarding 수행
                RequestDispatcher rd = request.getRequestDispatcher(uri);
                rd.forward(request, response);      // forward to the view page
            }
            
        } catch (Exception e) {
            logger.error("Exception : {}", e);
            throw new ServletException(e.getMessage(), e);
        }
    }
}