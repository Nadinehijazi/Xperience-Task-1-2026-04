package com.xperience.hero.repository;

import com.xperience.hero.domain.AttendanceStatus;
import com.xperience.hero.domain.Invitation;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InvitationRepository extends JpaRepository<Invitation, Long> {

    boolean existsByInviteToken(String inviteToken);

    Optional<Invitation> findByInviteToken(String inviteToken);

    List<Invitation> findAllByEvent_Id(Long eventId);

    List<Invitation> findAllByEvent_IdAndAttendanceStatus(Long eventId, AttendanceStatus attendanceStatus);

    long countByEvent_IdAndAttendanceStatus(Long eventId, AttendanceStatus attendanceStatus);

    Optional<Invitation> findFirstByEvent_IdAndAttendanceStatusOrderByWaitlistedAtAscIdAsc(
        Long eventId,
        AttendanceStatus attendanceStatus
    );
}
