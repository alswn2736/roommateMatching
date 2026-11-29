package model.dto.mypage;

import java.util.ArrayList;
import java.util.List;

import model.dto.PostDTO;

/** 신청자 관리 화면: 내가 쓴 모집글 1개 + 신청자 목록 */
public class MyPostDTO {

    /** 모집이 끝난 글의 status 값 (모집완료) */
    public static final String CLOSED = "CLOSED";

    private PostDTO post;
    private List<ApplicantDTO> applicants = new ArrayList<ApplicantDTO>();

    public MyPostDTO() {}

    public MyPostDTO(PostDTO post, List<ApplicantDTO> applicants) {
        this.post = post;
        if (applicants != null) {
            this.applicants = applicants;
        }
    }

    /**
     * 모집 인원이 다 찼는지.
     * post.capacity = 작성자를 제외한 모집 인원 (feed 기준: 2인실 = 1, 4인실 = 3)
     */
    public static boolean isFull(PostDTO p) {
        return p.getCapacity() > 0 && p.getAcceptedCount() >= p.getCapacity();
    }

    /** 방 인원 = 모집 인원 + 작성자 본인 (2인실, 4인실) */
    public static int roomSize(PostDTO p) {
        return p.getCapacity() + 1;
    }

    public static boolean isRecruiting(PostDTO p) {
        String s = p.getStatus();
        boolean closedStatus = s != null
                && (CLOSED.equalsIgnoreCase(s) || "DONE".equalsIgnoreCase(s)
                    || "COMPLETE".equalsIgnoreCase(s) || "모집완료".equals(s));
        return !closedStatus && !isFull(p);
    }

    public boolean isRecruiting() {
        return post != null && isRecruiting(post);
    }

    public int getPendingCount() {
        int n = 0;
        for (ApplicantDTO a : applicants) {
            if (a.isPending()) n++;
        }
        return n;
    }

    public String getRoomLabel() {
        return post == null || post.getCapacity() <= 0 ? "인원 미정" : roomSize(post) + "인실 희망";
    }

    public PostDTO getPost() { return post; }
    public void setPost(PostDTO post) { this.post = post; }

    public List<ApplicantDTO> getApplicants() { return applicants; }
    public void setApplicants(List<ApplicantDTO> applicants) { this.applicants = applicants; }
}
