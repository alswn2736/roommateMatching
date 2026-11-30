document.addEventListener("DOMContentLoaded", function () {
	
	// ===== 글쓰기 모달 및 관련 요소 가져오기 =====
    const overlay = document.getElementById("writeModalOverlay");
    const openButton = document.getElementById("openWriteModal");
    const closeButton = document.getElementById("closeWriteModal");
    const cancelButton = document.getElementById("cancelWriteModal");
    const form = document.getElementById("writeForm");
    const postList = document.getElementById("postList");

    if (!overlay || !openButton || !form) {
        console.error("글쓰기 모달 요소를 찾을 수 없습니다.");
        return;
    }
	
	// ===== 모달 내부의 입력 요소 가져오기 =====
    const titleInput = document.getElementById("recruitTitle");
    const postIdInput = document.getElementById("writePostId");
    const descriptionInput = form.querySelector('[name="description"]');
    const modalTitle = document.getElementById("writeModalTitle");
    const submitButton = document.getElementById("writeSubmitButton");
	const deleteButton = document.getElementById("deletePostButton");

    const contextPath = form.action.split("/app/")[0];

    // ===== 선택 스타일 갱신 =====
    function updateSelectedStyle() {
		// 방 종류 선택 항목의 스타일 갱신
        overlay.querySelectorAll(".roomTypeOption").forEach(function (label) {
            const radio = label.querySelector("input");
            label.classList.toggle("selected", radio.checked);
        });
		
		// 생활 습관 선택 항목의 스타일 갱신
        overlay.querySelectorAll(".habitTag").forEach(function (label) {
            const checkbox = label.querySelector("input");
            label.classList.toggle("selected", checkbox.checked);
        });
    }

    // ===== 선택된 라디오 버튼과 체크박스에 selected 적용 =====
    function resetForm() {
        form.reset();

        if (postIdInput) postIdInput.value = "";

        const doubleRoom = form.querySelector(
            'input[name="roomType"][value="DOUBLE"]'
        );
		
		// 2인실 기본 선택 설정
        if (doubleRoom) doubleRoom.checked = true;
		
		// 작성 요청 주소로 설정
        form.action = contextPath + "/app/feed/write";
		
		// 모달 제목과 제출 버튼 문구
        if (modalTitle) modalTitle.textContent = "새 메이트 모집글 작성";
        if (submitButton) submitButton.textContent = "모집글 등록하기";
		if (deleteButton) deleteButton.hidden = true;
		
		// 선택 항목의 스타일 갱신
        updateSelectedStyle();
    }

    // ===== 새 모집글 작성 모달 열기 =====
    function openModal() {
        resetForm();
		
		// 모달 표시 및 배경 스크롤 방지
        overlay.hidden = false;
        document.body.style.overflow = "hidden";
    }

    // ===== 기존 모집글 수정 모달 열기 =====
    function openEditModal(card) {
        if (!card) return;
		
		// 이전 입력값을 초기화한 후 기존 게시글 데이터 입력
        resetForm();
		
		// 기존 게시글 정보 가져오기
		// 게시글 id, 제목
        if (postIdInput) postIdInput.value = card.dataset.id || "";
        if (titleInput) titleInput.value = card.dataset.title || "";
		
		// 방 종류
        const roomType = form.querySelector(
            'input[name="roomType"][value="' + card.dataset.roomType + '"]'
        );

        if (roomType) roomType.checked = true;

		// 수면 패턴
		form.querySelectorAll('input[name="sleepTime"]').forEach(function (input) {
		    input.checked =
		        (input.value === "아침형" && card.dataset.kwSleeptime === "M") ||
		        (input.value === "저녁형" && card.dataset.kwSleeptime === "E");
		});

		// 흡연 여부
		form.querySelectorAll('input[name="smoking"]').forEach(function (input) {
		    input.checked =
		        (input.value === "비흡연자" && card.dataset.kwSmoking === "N") ||
		        (input.value === "흡연 선호" && card.dataset.kwSmoking === "Y");
		});

		// 성향
		form.querySelectorAll('input[name="sensitivity"]').forEach(function (input) {
		    input.checked =
		        (input.value === "조용한 편" && card.dataset.kwSensitivity === "Q") ||
		        (input.value === "사교적인 편" && card.dataset.kwSensitivity === "S");
		});

		// 기타 습관
		form.querySelectorAll('input[name="habits"]').forEach(function (input) {
		    if (input.value === "에어컨 빵빵") {
		        input.checked = card.dataset.kwAircon === "Y";
		    } else if (input.value === "위생청결 철저") {
		        input.checked = card.dataset.kwClean === "Y";
		    }
		});
		
		// 기존 게시글 입력
        if (descriptionInput) {
            descriptionInput.value = card.dataset.content || "";
        }
		
		// 수정 요청 주소로 변경
        form.action = contextPath + "/app/feed/update";
		
		// 모달 제목과 제출 버튼 문구를 수정 모드에 맞게 변경
        if (modalTitle) modalTitle.textContent = "모집글 수정";
        if (submitButton) submitButton.textContent = "수정하기";
		
		// 수정 모드에서는 삭제 버튼 표시
		if (deleteButton) deleteButton.hidden = false;
		
        updateSelectedStyle();
		
		// 모달 표시 및 배경 스크롤 방지
        overlay.hidden = false;
        document.body.style.overflow = "hidden";
    }

    // ===== 글쓰기 모달 닫기 =====
    function closeModal() {
        overlay.hidden = true;
		// 배경 스크롤 허용
        document.body.style.overflow = "";
    }

    // ===== 글쓰기 버튼 클릭 시 새 모집글 작성 모달 열기 =====
    openButton.addEventListener("click", openModal);

	// ===== 수정 버튼 클릭 이벤트 처리 =====
	if (postList) {
	    postList.addEventListener("click", function (event) {
			// 클릭한 요소 또는 상위 요소에서 수정 버튼 찾기
	        const editButton = event.target.closest(".editPostButton");
			
			// 수정 버튼을 클릭하지 않았다면 종료
	        if (!editButton) return;
			
			// 기본 동작과 부모 요소로의 이벤트 전파 방지
	        event.preventDefault();
	        event.stopPropagation();
			
			// 수정 버튼이 속한 게시글 카드 찾기
	        const card = editButton.closest(".postCard");
			
	        openEditModal(card);
	    });
	}
	
	// ===== 닫기 버튼 클릭 시 모달 닫기 =====
    if (closeButton) {
        closeButton.addEventListener("click", closeModal);
    }
	
	// ===== 취소 버튼 클릭 시 모달 닫기 =====
    if (cancelButton) {
        cancelButton.addEventListener("click", closeModal);
    }
	
	// ===== 삭제 버튼 클릭 시 게시글 삭제 처리 =====
	if (deleteButton) {
	    deleteButton.addEventListener("click", function () {
			// 삭제 여부를 사용자에게 확인
	        if (!confirm("정말 모집글을 삭제하시겠습니까?")) {
	            return;
	        }

	        const postId = postIdInput.value;
			
			// 삭제 요청을 전송할 form 요소 동적으로 생성
	        const deleteForm = document.createElement("form");
	        deleteForm.method = "POST";
	        deleteForm.action = contextPath + "/app/feed/delete";
			
			// 게시글 ID를 전달할 hidden input 생성
	        const input = document.createElement("input");
	        input.type = "hidden";
	        input.name = "postId";
	        input.value = postId;
			// input을 form에 추가하고 body에 form 추가
	        deleteForm.appendChild(input);
	        document.body.appendChild(deleteForm);
			
	        deleteForm.submit();
	    });
	}
	
	// ===== 모달 바깥 영역 클릭 시 신청 모달 닫기 =====
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closeModal();
        }
    });

    // ===== 방 종류 라디오 버튼 변경 시 선택 스타일 갱신 =====
    overlay.querySelectorAll(".roomTypeOption input").forEach(function (input) {
        input.addEventListener("change", updateSelectedStyle);
    });

    // ===== 생활 습관 체크박스 변경 시 선택 스타일 갱신 =====
    overlay.querySelectorAll(".habitTag input").forEach(function (input) {
        input.addEventListener("change", updateSelectedStyle);
    });
});