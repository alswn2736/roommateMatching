
document.addEventListener("DOMContentLoaded", function () {

    const overlay = document.getElementById("detailModalOverlay");
    const closeButton = document.getElementById("closeDetailModal");
    const applyButton = document.getElementById("openApplyModal");
	const detailCapacity = document.getElementById("detailCapacity");

    if (!overlay) {
        console.error("detailModalOverlay를 찾을 수 없습니다.");
        return;
    }

    const detailTitle = document.getElementById("detailTitle");
    const detailRoomType = document.getElementById("detailRoomType");
    const detailAuthorName = document.getElementById("detailAuthorName");
    const detailAuthorInfo = document.getElementById("detailAuthorInfo");
    const detailSmoking = document.getElementById("detailSmoking");
    const detailSleep = document.getElementById("detailSleep");
    const detailDescription = document.getElementById("detailDescription");
    const tagContainer = document.getElementById("detailTags");

    const avatarImage = document.getElementById("detailAvatarImage");
	
    const defaultDescription =
        "새 학기를 함께할 조용하고 깔끔한 룸메이트를 찾고 있습니다. 아침형 생활 패턴을 가지신 분과 좋은 메이트가 되고 싶어요! 시험 기간에도 서로 조용하며 배려할 줄 아는 분이면 좋겠습니다. 편하게 연락주세요!";
		
    window.openDetailModal = function (card) {

        if (!card) return;
		
        if (detailTitle) {
            detailTitle.textContent = card.dataset.title || "";
        }
		
        if (detailRoomType) {
            detailRoomType.textContent = card.dataset.room || "";
        }
		
        if (detailAuthorName) {
            detailAuthorName.textContent = card.dataset.nickname || "";
        }
		
		if (detailAuthorInfo) {
		    detailAuthorInfo.textContent =
		        (card.dataset.major || "") + " · " +
		        (card.dataset.authorInfo || "");
		}
		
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
		
		if (detailRoomType) {
		    detailRoomType.textContent = "기숙사" + card.dataset.room || "";
		}

		if (detailCapacity) {
		    detailCapacity.textContent = (card.dataset.capacity || "0") + "명";
		}
		
		if (detailSmoking) {
		    if (card.dataset.kwSmoking === "N") {
		        detailSmoking.textContent = "비흡연자";
		    } else if (card.dataset.kwSmoking === "Y") {
		        detailSmoking.textContent = "흡연 선호";
		    } else {
		        detailSmoking.textContent = "미입력";
		    }
		}
		
		if (detailSleep) {
		    if (card.dataset.kwSleeptime === "M") {
		        detailSleep.textContent = "아침형";
		    } else if (card.dataset.kwSleeptime === "E") {
		        detailSleep.textContent = "저녁형";
		    } else {
		        detailSleep.textContent = "미입력";
		    }
		}
		
        const description = card.querySelector(".postDescription");

        if (detailDescription) {
            detailDescription.textContent =
                description && description.textContent.trim()
                    ? description.textContent.trim()
                    : defaultDescription;
        }
		
		if (tagContainer) {
		    tagContainer.replaceChildren();

		    const tags = [];

		    if (card.dataset.kwSensitivity === "Q") {
		        tags.push("조용한 편");
		    } else if (card.dataset.kwSensitivity === "S") {
		        tags.push("사교적인 편");
		    }

		    if (card.dataset.kwAircon === "Y") {
		        tags.push("에어컨 빵빵");
		    }

		    if (card.dataset.kwClean === "Y") {
		        tags.push("위생청결 철저");
		    }

		    tags.forEach(function (tag) {
		        const span = document.createElement("span");
		        span.textContent = "#" + tag;
		        tagContainer.appendChild(span);
		    });
		}
		
        overlay.dataset.postId = card.dataset.id || "";
		
        overlay.hidden = false;
        document.body.style.overflow = "hidden";
    };
	
    function closeDetail() {
        overlay.hidden = true;
        document.body.style.overflow = "";
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeDetail);
    }
	
    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
            closeDetail();
        }
    });
	
    if (applyButton) {
        applyButton.addEventListener("click", function () {

            const applyOverlay =
                document.getElementById("applyModalOverlay");

            if (!applyOverlay) {
                console.error("applyModalOverlay를 찾을 수 없습니다.");
                return;
            }

            applyOverlay.dataset.postId =
                overlay.dataset.postId || "";

            applyOverlay.hidden = false;
            overlay.hidden = true;

            document.body.style.overflow = "hidden";
        });
    }
});
