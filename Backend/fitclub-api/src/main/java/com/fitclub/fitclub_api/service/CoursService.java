package com.fitclub.fitclub_api.service;

import com.fitclub.fitclub_api.dto.CoursRequest;
import com.fitclub.fitclub_api.entity.Cours;
import com.fitclub.fitclub_api.exception.ConflictException;
import com.fitclub.fitclub_api.exception.ResourceNotFoundException;
import com.fitclub.fitclub_api.repository.CoursRepository;
import com.fitclub.fitclub_api.repository.ReservationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CoursService {

    private final CoursRepository repository;
    private final ReservationRepository reservationRepository;

    public CoursService(CoursRepository repository, ReservationRepository reservationRepository) {
        this.repository = repository;
        this.reservationRepository = reservationRepository;
    }

    public List<Cours> findAll() {
        return repository.findAll();
    }

    public Cours findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cours introuvable : " + id));
    }

    public Cours create(CoursRequest request) {
        Cours cours = new Cours();
        apply(cours, request);
        return repository.save(cours);
    }

    public Cours update(Long id, CoursRequest request) {
        Cours cours = findById(id);
        apply(cours, request);
        return repository.save(cours);
    }

    public void delete(Long id) {
        Cours cours = findById(id);
        if (reservationRepository.existsByCoursId(id)) {
            throw new ConflictException("Impossible de supprimer : ce cours a des réservations");
        }
        repository.delete(cours);
    }

    private void apply(Cours cours, CoursRequest r) {
        cours.setTitre(r.getTitre());
        cours.setCoach(r.getCoach());
        cours.setSalle(r.getSalle());
        cours.setDateHeure(r.getDateHeure());
        cours.setDureeMinutes(r.getDureeMinutes());
        cours.setCapaciteMax(r.getCapaciteMax());
        cours.setNiveau(r.getNiveau());
    }
}