<%@ page contentType="text/html; charset=utf-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="jakarta.tags.functions" %>
<%--
  공통 헤더. <%@ include %>(마이페이지)와 <jsp:include>(feed, group) 양쪽에서 쓰이므로
  변수 이름은 다른 페이지와 겹치지 않게 hdr 로 시작한다.
  - 마이페이지 화면: Command 가 request 에 담은 최신 정보(me) 사용
  - 그 외 화면: 로그인 세션(loginMember, model.domain.User) 사용
--%>
<c:set var="hdrCtx" value="${pageContext.request.contextPath}" />
<c:set var="hdrUser" value="${not empty requestScope.me ? requestScope.me : sessionScope.loginMember}" />
<c:choose>
    <c:when test="${not empty hdrUser.nickname}"><c:set var="hdrName" value="${hdrUser.nickname}" /></c:when>
    <c:when test="${not empty hdrUser.name}"><c:set var="hdrName" value="${hdrUser.name}" /></c:when>
    <c:otherwise><c:set var="hdrName" value="회원" /></c:otherwise>
</c:choose>
<c:choose>
    <c:when test="${empty hdrUser.profileImg}"><c:set var="hdrImg" value="/assets/image/mypage/Avatar.png" /></c:when>
    <c:when test="${fn:startsWith(hdrUser.profileImg, '/')}"><c:set var="hdrImg" value="${hdrUser.profileImg}" /></c:when>
    <c:otherwise><c:set var="hdrImg" value="/${hdrUser.profileImg}" /></c:otherwise>
</c:choose>
<header class="topHeader">
    <div class="mainContent">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M1.9992 18.8287C1.99931 18.2982 2.21012 17.7896 2.58525 17.4145L9.39985 10.5999C8.91566 9.20998 8.91751 7.69685 9.4051 6.30808C9.89268 4.91932 10.8371 3.73713 12.084 2.95491C13.3308 2.1727 14.8061 1.83677 16.2687 2.00208C17.7313 2.16739 19.0944 2.82415 20.1352 3.86492C21.176 4.90569 21.8328 6.26886 21.9981 7.73143C22.1634 9.19399 21.8274 10.6694 21.0452 11.9162C20.263 13.163 19.0808 14.1075 17.6921 14.595C16.3033 15.0826 14.7902 15.0845 13.4002 14.6003L12.5861 15.4144C12.2111 15.7895 11.7024 16.0003 11.172 16.0004H11C10.7347 16.0004 10.4804 16.1058 10.2928 16.2933C10.1053 16.4809 9.9999 16.7353 9.9999 17.0005V18.0006C9.9999 18.2658 9.89453 18.5202 9.70698 18.7078C9.51943 18.8953 9.26505 19.0007 8.99981 19.0007H7.99972C7.73448 19.0007 7.48011 19.106 7.29256 19.2936C7.105 19.4811 6.99964 19.7355 6.99964 20.0008V21.0009C6.99964 21.2661 6.89427 21.5205 6.70672 21.708C6.51917 21.8956 6.26479 22.0009 5.99955 22.0009H2.99929C2.73405 22.0009 2.47967 21.8956 2.29212 21.708C2.10456 21.5205 1.9992 21.2661 1.9992 21.0009V18.8287Z" stroke="white" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span class="mainTitle">
            <a href="${hdrCtx}/app/feed">룸메이트</a>
        </span>
    </div>
    <div class="topStatus">
        <c:choose>
            <c:when test="${not empty hdrUser}">
                <a href="${hdrCtx}/mypage" title="마이페이지">
                    <div class="topProfileImg" style="background-image: url('${hdrCtx}<c:out value="${hdrImg}"/>'); background-size: cover; background-position: center;"></div>
                </a>
                <span class="topName"><a href="${hdrCtx}/mypage"><c:out value="${hdrName}" /> 님</a></span>
            </c:when>
            <c:otherwise>
                <span class="topName"><a href="${hdrCtx}/app/login">로그인</a></span>
            </c:otherwise>
        </c:choose>
    </div>
</header>
