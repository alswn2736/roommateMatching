document.addEventListener("DOMContentLoaded", function () {
	
	// ===== 신청 모달 요소 가져오기 =====
    const overlay = document.getElementById("applyModalOverlay");
    const message = document.getElementById("applyMessage");
    const count = document.getElementById("applyCharacterCount");
    const cancelButton = document.getElementById("cancelApplyModal");
	const form = document.getElementById("applyForm");
	const postIdInput = document.getElementById("applyPostId");
	
	
    if (!overlay || !message) return;
    
	// ===== 메시지 글자 수 표시하는 함수 =====
    function updateCount() {
        if (count) {
            count.textContent = message.value.length;
        }
    }
    
	// ===== 신청 모달 닫는 함수 =====
    function closeApply() {
        overlay.hidden = true;
        document.body.style.overflow = "";
       
		// 신청 모달을 닫으면 모집글 상세 모달 다시 표시
        const detailOverlay = document.getElementById("detailModalOverlay");
			
        if (detailOverlay) {
            detailOverlay.hidden = false;
            document.body.style.overflow = "hidden";
        }
    }
	
	// ===== 메시지 입력 시 글자 수 업데이트 =====
    message.addEventListener("input", updateCount);
	
	// ===== 취소 버튼 클릭 시 신청 모달 닫기 =====
    if (cancelButton) {
        cancelButton.addEventListener("click", closeApply);
    }
	
	// ===== 모달 바깥 영역 클릭 시 신청 모달 닫기 =====
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closeApply();
        }
    });
	
	// ===== 신청 폼 제출 전 입력값 검사 =====
	if (form) {
	    form.addEventListener("submit", function (event) {
	        const postId = overlay.dataset.postId;

	        if (!postId) {
	            event.preventDefault();
	            alert("신청할 모집글을 찾을 수 없습니다.");
	            return;
	        }

	        postIdInput.value = postId;
			
			//메시지가 비어있는 경우
	        if (!message.value.trim()) {
	            event.preventDefault();
	            alert("보낼 한 마디를 입력해 주세요.");
	            message.focus();
	            return;
	        }
			
			//메시지가 300글자 넘어가면 입력 중단
	        if (message.value.length > 300) {
	            event.preventDefault();
	            alert("메시지는 300자 이내로 작성해 주세요.");
	            message.focus();
	            return;
	        }
	    });
	}
	
    updateCount();
});