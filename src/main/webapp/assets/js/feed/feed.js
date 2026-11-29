document.addEventListener("DOMContentLoaded", function () {
	// ===== 모집글 목록 요소 가져오기 =====
    const postList = document.getElementById("postList");

    if (!postList) {
        console.error("postList 요소를 찾을 수 없습니다.");
        return;
    }
	
	// ===== 모집글 목록에 있는 모든 게시글 카드를 배열로 변환 =====
    const cards = Array.from(postList.querySelectorAll(".postCard"));

    // ===== 등록일을 현재 시간 기준으로 표시하는 함수 =====
    function formatRelativeDate(date) {
		
		//현재 시간과 등록 시간의 차 계산
        const now = new Date();
        const diff = now - date;
		
		// 시간 차이를 분, 시간, 일 단위로 변환
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
		
		
        if (minutes < 1) { // 등록 시간이 1분 미만이면 '방금 전' 표시
            return "방금 전";
        } else if (minutes < 60) { // 등록 시간이 1시간 미만이면 분 단위로 표시
            return minutes + "분 전";
        } else if (hours < 24) { // 등록 시간이 24시간 미만이면 시간 단위로 표시
            return hours + "시간 전";
        } else if (days < 8) { // 등록 시간이 7일 이하면 일 단위로 표시
            return days + "일 전";
        } else { // 8일 이상이면 연.월.일 형식으로 표시
            return date.getFullYear() + "." +
                String(date.getMonth() + 1).padStart(2, "0") + "." +
                String(date.getDate()).padStart(2, "0");
        }
    }

    // 모든 게시글의 등록일 표시
    cards.forEach(function (card) {
		
        const date = new Date(Number(card.dataset.date));
        const relativeDate = card.querySelector(".relativeDate");
		
        if (relativeDate) {
            relativeDate.textContent = formatRelativeDate(date);
        }
    });

    // ===== 게시글 클릭 시 상세 모달 열기 =====
    postList.addEventListener("click", function (event) {
		// 수정 버튼 클릭 시 상세 모달을 열지 않음
		if (event.target.closest(".editPostButton")) {
		    return;
		}
		
		// 클릭한 요소에서 가장 가까운 게시글 카드 찾기
        const card = event.target.closest(".postCard");
		
        if (!card) {
            return;
        }
		
		// 상세 모달을 여는 함수가 존재하는지 확인
        if (typeof window.openDetailModal === "function") {
            window.openDetailModal(card);
        } else {
            console.error(
                "openDetailModal 함수를 찾을 수 없습니다. detail.js를 확인하세요."
            );
        }
    });

});