package com.fitclub.fitclub_api.service;

import com.fitclub.fitclub_api.dto.AdherentRequest;
import com.fitclub.fitclub_api.dto.AdherentResponse;
import com.fitclub.fitclub_api.entity.Abonnement;
import com.fitclub.fitclub_api.entity.Adherent;
import com.fitclub.fitclub_api.exception.ConflictException;
import com.fitclub.fitclub_api.exception.ResourceNotFoundException;
import com.fitclub.fitclub_api.repository.AbonnementRepository;
import com.fitclub.fitclub_api.repository.AdherentRepository;
import com.fitclub.fitclub_api.repository.ReservationRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class AdherentService {

    private final AdherentRepository adherentRepository;
    private final AbonnementRepository abonnementRepository;
    private final ReservationRepository reservationRepository;

    public AdherentService(AdherentRepository adherentRepository,
                           AbonnementRepository abonnementRepository,
                           ReservationRepository reservationRepository) {
        this.adherentRepository = adherentRepository;
        this.abonnementRepository = abonnementRepository;
        this.reservationRepository = reservationRepository;
    }

    @Transactional(readOnly = true)
    public List<AdherentResponse> findAll() {
        return adherentRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public AdherentResponse findById(Long id) {
        return toResponse(getEntity(id));
    }

    public AdherentResponse create(AdherentRequest request) {
        if (adherentRepository.existsByEmail(request.getEmail())) {
            throw new ConflictException("Un adhérent avec cet email existe déjà");
        }
        Adherent adherent = new Adherent();
        adherent.setDateInscription(LocalDate.now());
        applyRequest(adherent, request);
        return toResponse(adherentRepository.save(adherent));
    }

    public AdherentResponse update(Long id, AdherentRequest request) {
        Adherent adherent = getEntity(id);
        if (adherentRepository.existsByEmailAndIdNot(request.getEmail(), id)) {
            throw new ConflictException("Un adhérent avec cet email existe déjà");
        }
        applyRequest(adherent, request);
        return toResponse(adherentRepository.save(adherent));
    }

    public void delete(Long id) {
        Adherent adherent = getEntity(id);
        if (reservationRepository.existsByAdherentId(id)) {
            throw new ConflictException("Impossible de supprimer : cet adhérent a des réservations");
        }
        adherentRepository.delete(adherent);
    }

    // ---- méthodes privées ----

    private Adherent getEntity(Long id) {
        return adherentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Adhérent introuvable : " + id));
    }

    private void applyRequest(Adherent adherent, AdherentRequest r) {
        adherent.setNom(r.getNom());
        adherent.setPrenom(r.getPrenom());
        adherent.setEmail(r.getEmail());
        adherent.setTelephone(r.getTelephone());
        adherent.setDateNaissance(r.getDateNaissance());
        if (r.getAbonnementId() != null) {
            Abonnement abonnement = abonnementRepository.findById(r.getAbonnementId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Abonnement introuvable : " + r.getAbonnementId()));
            adherent.setAbonnement(abonnement);
        } else {
            adherent.setAbonnement(null);
        }
    }

    private AdherentResponse toResponse(Adherent a) {
        AdherentResponse res = new AdherentResponse();
        res.setId(a.getId());
        res.setNom(a.getNom());
        res.setPrenom(a.getPrenom());
        res.setEmail(a.getEmail());
        res.setTelephone(a.getTelephone());
        res.setDateNaissance(a.getDateNaissance());
        res.setDateInscription(a.getDateInscription());
        if (a.getAbonnement() != null) {
            res.setAbonnementId(a.getAbonnement().getId());
            res.setAbonnementNom(a.getAbonnement().getNom());
        }
        return res;
    }
}