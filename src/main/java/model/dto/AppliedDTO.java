package model.dto;

import java.sql.Timestamp;


/**
 * 신청자 관리 화면 아래 "내가 신청한 모집글": 내 신청 1건 + 모집글 + 글 작성자 정보.
 * 작성자 정보(이름·학과·사진 등)는 ProfileView 에서 물려받아 공개 범위가 그대로 적용된다.
 */
public class AppliedDTO extends ProfileView {

    // 신청 정보
    private int applyId;
    private int postId;
    private String introduction;
    private String status;        // 내 신청 상태 (PENDING / ACCEPTED / REJECTED)
    private Timestamp createAt;

    // 모집글 정보
    private String title;
    private int capacity;         // 작성자를 제외한 모집 인원 (2인실 = 1, 4인실 = 3)
    private int acceptedCount;
    private String postStatus;

    public boolean isPending() { return ApplyDTO.PENDING.equals(status); }
    public boolean isAccepted() { return ApplyDTO.ACCEPTED.equals(status); }
    public boolean isRejected() { return ApplyDTO.REJECTED.equals(status); }

    public String getStatusLabel() {
        if (isAccepted()) return "수락됨";
        if (isRejected()) return "거절됨";
        return "대기중";
    }

    public String getRoomLabel() {
        return capacity <= 0 ? "인원 미정" : (capacity + 1) + "인실";
    }

    public int getApplyId() { return applyId; }
    public void setApplyId(int applyId) { this.applyId = applyId; }

    public int getPostId() { return postId; }
    public void setPostId(int postId) { this.postId = postId; }

    public String getIntroduction() { return introduction; }
    public void setIntroduction(String introduction) { this.introduction = introduction; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Timestamp getCreateAt() { return createAt; }
    public void setCreateAt(Timestamp createAt) { this.createAt = createAt; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public int getCapacity() { return capacity; }
    public void setCapacity(int capacity) { this.capacity = capacity; }

    public int getAcceptedCount() { return acceptedCount; }
    public void setAcceptedCount(int acceptedCount) { this.acceptedCount = acceptedCount; }

    public String getPostStatus() { return postStatus; }
    public void setPostStatus(String postStatus) { this.postStatus = postStatus; }
}
