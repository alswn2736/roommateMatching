document.addEventListener("DOMContentLoaded", function () {
	
	// ===== 모달 및 버튼 요소 가져오기 =====
    const overlay = document.getElementById("detailModalOverlay");
    const closeButton = document.getElementById("closeDetailModal");
    const applyButton = document.getElementById("openApplyModal");
	const detailCapacity = document.getElementById("detailCapacity");

    if (!overlay) {
        console.error("detailModalOverlay를 찾을 수 없습니다.");
        return;
    }
	
	// ===== 모달 내부에 게시글 정보를 표시할 요소 =====
    const detailTitle = document.getElementById("detailTitle");
    const detailRoomType = document.getElementById("detailRoomType");
    const detailAuthorName = document.getElementById("detailAuthorName");
    const detailAuthorInfo = document.getElementById("detailAuthorInfo");
    const detailSmoking = document.getElementById("detailSmoking");
    const detailSleep = document.getElementById("detailSleep");
    const detailDescription = document.getElementById("detailDescription");
    const tagContainer = document.getElementById("detailTags");
    const avatarImage = document.getElementById("detailAvatarImage");
	
	// ===== 모집글 카드를 전달받아 상세 모달을 열고 게시글 정보 표시 =====
    window.openDetailModal = function (card) {
        if (!card) return;
		
		//게시글 제목 표시
        if (detailTitle) {
            detailTitle.textContent = card.dataset.title || "";
        }
		
		//방 유형 표시
        if (detailRoomType) {
            detailRoomType.textContent = card.dataset.room || "";
        }
		
		//작성자 닉네임 표시
        if (detailAuthorName) {
            detailAuthorName.textContent = card.dataset.nickname || "";
        }
		
		//작성자의 학과 및 추가 정보 표시
		if (detailAuthorInfo) {
		    detailAuthorInfo.textContent =
		        (card.dataset.major || "") + " · " +
		        (card.dataset.authorInfo || "");
		}
		
		//프로필 이미지가 있으면 표시하고, 없으면 숨김
		if (avatarImage) {
			const profile = (card.dataset.profile || "").trim();
			console.log("프로필 이미지 경로:", profile);

		    if (profile && profile !== "null") {
		        avatarImage.src = profile;
		        avatarImage.hidden = false;
		    } else {
		        avatarImage.hidden = true;
		        avatarImage.removeAttribute("src");
		    }
		}
		
		//방 유형을 '기숙사' 문구와 함께 표시
		if (detailRoomType) {
		    detailRoomType.textContent = "기숙사" + card.dataset.room || "";
		}
		
		//모집 인원 표시
		if (detailCapacity) {
		    detailCapacity.textContent = (card.dataset.capacity || "0") + "명";
		}
		
		//흡연 여부 문구 설정
		if (detailSmoking) {
		    if (card.dataset.kwSmoking === "N") {
		        detailSmoking.textContent = "비흡연자";
		    } else if (card.dataset.kwSmoking === "Y") {
		        detailSmoking.textContent = "흡연 선호";
		    } else {
		        detailSmoking.textContent = "미입력";
		    }
		}
		
		//수면 패턴 문구 설정
		if (detailSleep) {
		    if (card.dataset.kwSleeptime === "M") {
		        detailSleep.textContent = "아침형(얼리버드)";
		    } else if (card.dataset.kwSleeptime === "E") {
		        detailSleep.textContent = "저녁형(올빼미)";
		    } else {
		        detailSleep.textContent = "미입력";
		    }
		}
		
		//게시글 상세 설명 가져오기
        const description = card.querySelector(".postDescription");
		
		//상세 설명 표시
        if (detailDescription) {
            detailDescription.textContent =
                description ? description.textContent.trim() : "";
        }
		
		// ===== 게시글의 키워드를 태그 형태로 표시 =====
		if (tagContainer) {
			//기존에 표시된 태그 제거
		    tagContainer.replaceChildren();
			
		    const tags = []; //표시할 태그를 저장할 배열
			
			//성향에 따라 태그 추가
		    if (card.dataset.kwSensitivity === "Q") {
		        tags.push("조용한 편");
		    } else if (card.dataset.kwSensitivity === "S") {
		        tags.push("사교적인 편");
		    }
			
			//에어컨 사용 여부에 따라 태그 추가
		    if (card.dataset.kwAircon === "Y") {
		        tags.push("에어컨 빵빵");
		    }
			
			//청결 여부에 따라 태그 추가
		    if (card.dataset.kwClean === "Y") {
		        tags.push("위생청결 철저");
		    }
			
			// ===== 배열에 저장된 태그를 HTML 요소로 생성하여 화면에 추가 =====
		    tags.forEach(function (tag) {
		        const span = document.createElement("span");
		        span.textContent = "#" + tag;
		        tagContainer.appendChild(span);
		    });
		}
		
		// ===== 현재 선택한 게시글 ID를 모달에 저장 =====
        overlay.dataset.postId = card.dataset.id || "";
		
		//상세 모달 표시
        overlay.hidden = false;
		
		//모달이 열려있는 동안 스크롤 방지
		document.body.style.overflow = "hidden";
    };
	
	// ===== 상세 모달 닫기 함수 =====
    function closeDetail() {
		//모달 숨기기
        overlay.hidden = true;
		
		//배경 페이지 스크롤 다시 허용
		document.body.style.overflow = "";
    }
	
    if (closeButton) {
        closeButton.addEventListener("click", closeDetail);
    }
	
	// ===== 모달 바깥 영역 클릭 시 신청 모달 닫기 =====
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closeDetail();
        }
    });
	
	// ===== 신청하기 버튼 클릭 시 신청 모달 열기 =====
    if (applyButton) {
        applyButton.addEventListener("click", function () {
			// 신청 모달 요소 가져오기
            const applyOverlay = document.getElementById("applyModalOverlay");

            if (!applyOverlay) {
                console.error("applyModalOverlay를 찾을 수 없습니다.");
                return;
            }
			
			// 상세 모달에 저장된 게시글 ID를 신청 모달에도 전달
            applyOverlay.dataset.postId = overlay.dataset.postId || "";
			
			// 신청 모달 표시, 상세 모달 숨기기
            applyOverlay.hidden = false;
            overlay.hidden = true;
			
			// 신청 모달이 열려 있는 동안 배경 스크롤 방지
            document.body.style.overflow = "hidden";
        });
    }
});
