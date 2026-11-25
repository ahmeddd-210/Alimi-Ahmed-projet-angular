package com.fitclub.fitclub_api.repository;

import com.fitclub.fitclub_api.entity.Adherent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdherentRepository extends JpaRepository<Adherent, Long> {
    boolean existsByEmail(String email);
    boolean existsByEmailAndIdNot(String email, Long id);
    boolean existsByAbonnementId(Long abonnementId);
}