package com.fitclub.fitclub_api.service;

import com.fitclub.fitclub_api.entity.Abonnement;
import com.fitclub.fitclub_api.exception.ConflictException;
import com.fitclub.fitclub_api.exception.ResourceNotFoundException;
import com.fitclub.fitclub_api.repository.AbonnementRepository;
import com.fitclub.fitclub_api.repository.AdherentRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AbonnementService {

    private final AbonnementRepository repository;
    private final AdherentRepository adherentRepository;

    public AbonnementService(AbonnementRepository repository,
                             AdherentRepository adherentRepository) {
        this.repository = repository;
        this.adherentRepository = adherentRepository;
    }

    public List<Abonnement> findAll() {
        return repository.findAll();
    }

    public Abonnement findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Abonnement introuvable : " + id));
    }

    public Abonnement create(Abonnement abonnement) {
        return repository.save(abonnement);
    }

    public Abonnement update(Long id, Abonnement data) {
        Abonnement existing = findById(id);
        existing.setNom(data.getNom());
        existing.setPrix(data.getPrix());
        existing.setDureeMois(data.getDureeMois());
        existing.setDescription(data.getDescription());
        return repository.save(existing);
    }

    public void delete(Long id) {
        Abonnement existing = findById(id);
        if (adherentRepository.existsByAbonnementId(id)) {
            throw new ConflictException(
                "Impossible de supprimer : des adhérents utilisent cet abonnement");
        }
        repository.delete(existing);
    }
}
