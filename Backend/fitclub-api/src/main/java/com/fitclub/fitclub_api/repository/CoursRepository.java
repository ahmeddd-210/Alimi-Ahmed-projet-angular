package com.fitclub.fitclub_api.repository;

import com.fitclub.fitclub_api.entity.Cours;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CoursRepository extends JpaRepository<Cours, Long> {
}