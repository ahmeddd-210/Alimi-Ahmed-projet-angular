package com.fitclub.fitclub_api.repository;

import com.fitclub.fitclub_api.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    long countByCoursIdAndStatut(Long coursId, String statut);

    boolean existsByAdherentIdAndCoursIdAndStatut(Long adherentId, Long coursId, String statut);

    List<Reservation> findByAdherentId(Long adherentId);

    List<Reservation> findByCoursId(Long coursId);

    boolean existsByAdherentId(Long adherentId);

    boolean existsByCoursId(Long coursId);
}