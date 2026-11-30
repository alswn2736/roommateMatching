<%@ page contentType="text/html; charset=utf-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="jakarta.tags.functions" %>

<div class="modalOverlay" id="applyModalOverlay" hidden>
    <section class="applyModal" role="dialog" aria-modal="true" aria-labelledby="applyModalTitle">
    
        <div class="applyHeading">
            <h2 id="applyModalTitle">룸메이트 신청</h2>

            <p class="applyNotice">
                신청 시 나의 기본 정보(공개 설정된 항목)가 상대방에게 전송됩니다.
            </p>
        </div>
        
        <div class="publicInfoBox">
            <h3>내 공개 정보 미리보기</h3>
            
            <div class="publicInfoRows">
			    <div class="publicInfoRow">
			        <span>닉네임</span>
			        <strong><c:out value="${loginMember.nickname}" /></strong>
			    </div>
			
			    <div class="publicInfoRow">
			        <span>학번</span>
			        <strong>
						<c:choose>
			                <c:when test="${loginMember.studentIdPublic}">
			           			<c:out value="${fn:substring(loginMember.studentId, 2, 4)}" />학번
			                </c:when>
			            	<c:otherwise>
			                    비공개
			                </c:otherwise>
			            </c:choose>
			        </strong>
			    </div>
			</div>
        </div>
        
        <form id="applyForm" class="applyForm" action="${pageContext.request.contextPath}/app/feed/apply" method="post">
        	<input type="hidden" id="applyPostId" name="postId">
	        <div class="applyMessageField">
	            <label for="applyMessage">보낼 한 마디</label>
	            <div class="applyMessageBox">
	                <textarea
					    id="applyMessage"
					    name="introduction"
					    class="form-control"
					    maxlength="300"
					    placeholder="안녕하세요! 룸메 구하는 글 보고 신청합니다. 저도 비흡연에 잠귀가 어두운 편이라..."
					    required></textarea>
	                    
	                <div class="characterCount">
	                    <span id="applyCharacterCount">0</span> / 300자
	                </div>
	            </div>
	        </div>
	        
	        <div class="applyActions">
			    <button type="button" id="cancelApplyModal" class="btn applyCancelButton">
			        취소
			    </button>
			
			    <button type="submit" id="submitApply" class="btn applySubmitButton">
			        신청하기
			    </button>
			</div>
		</form>
    </section>
</div>
