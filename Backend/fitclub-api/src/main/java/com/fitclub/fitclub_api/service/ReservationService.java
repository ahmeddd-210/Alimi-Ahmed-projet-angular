package com.fitclub.fitclub_api.service;

import com.fitclub.fitclub_api.dto.ReservationRequest;
import com.fitclub.fitclub_api.dto.ReservationResponse;
import com.fitclub.fitclub_api.entity.Adherent;
import com.fitclub.fitclub_api.entity.Cours;
import com.fitclub.fitclub_api.entity.Reservation;
import com.fitclub.fitclub_api.exception.BadRequestException;
import com.fitclub.fitclub_api.exception.ConflictException;
import com.fitclub.fitclub_api.exception.ResourceNotFoundException;
import com.fitclub.fitclub_api.repository.AdherentRepository;
import com.fitclub.fitclub_api.repository.CoursRepository;
import com.fitclub.fitclub_api.repository.ReservationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class ReservationService {

    public static final String CONFIRMEE = "CONFIRMEE";
    public static final String ANNULEE = "ANNULEE";

    private final ReservationRepository reservationRepository;
    private final AdherentRepository adherentRepository;
    private final CoursRepository coursRepository;

    public ReservationService(ReservationRepository reservationRepository,
                              AdherentRepository adherentRepository,
                              CoursRepository coursRepository) {
        this.reservationRepository = reservationRepository;
        this.adherentRepository = adherentRepository;
        this.coursRepository = coursRepository;
    }

    @Transactional(readOnly = true)
    public List<ReservationResponse> find(Long adherentId, Long coursId) {
        List<Reservation> list;
        if (adherentId != null) {
            list = reservationRepository.findByAdherentId(adherentId);
        } else if (coursId != null) {
            list = reservationRepository.findByCoursId(coursId);
        } else {
            list = reservationRepository.findAll();
        }
        return list.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ReservationResponse findById(Long id) {
        return toResponse(getEntity(id));
    }

    public ReservationResponse create(ReservationRequest request) {
        Adherent adherent = adherentRepository.findById(request.getAdherentId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Adhérent introuvable : " + request.getAdherentId()));
        Cours cours = coursRepository.findById(request.getCoursId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Cours introuvable : " + request.getCoursId()));

        if (cours.getDateHeure().isBefore(LocalDateTime.now())) {
            throw new BadRequestException("Ce cours est déjà passé");
        }
        if (reservationRepository.existsByAdherentIdAndCoursIdAndStatut(
                adherent.getId(), cours.getId(), CONFIRMEE)) {
            throw new ConflictException("Cet adhérent a déjà réservé ce cours");
        }
        long reservees = reservationRepository.countByCoursIdAndStatut(cours.getId(), CONFIRMEE);
        if (reservees >= cours.getCapaciteMax()) {
            throw new ConflictException("Ce cours est complet");
        }

        Reservation r = new Reservation();
        r.setAdherent(adherent);
        r.setCours(cours);
        r.setDateReservation(LocalDateTime.now());
        r.setStatut(CONFIRMEE);
        return toResponse(reservationRepository.save(r));
    }

    /** Annulation : on garde la trace avec le statut ANNULEE (la place est libérée). */
    public ReservationResponse cancel(Long id) {
        Reservation r = getEntity(id);
        r.setStatut(ANNULEE);
        return toResponse(reservationRepository.save(r));
    }

    public void delete(Long id) {
        reservationRepository.delete(getEntity(id));
    }

    @Transactional(readOnly = true)
    public long placesRestantes(Long coursId) {
        Cours cours = coursRepository.findById(coursId)
                .orElseThrow(() -> new ResourceNotFoundException("Cours introuvable : " + coursId));
        return cours.getCapaciteMax()
                - reservationRepository.countByCoursIdAndStatut(coursId, CONFIRMEE);
    }

    private Reservation getEntity(Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Réservation introuvable : " + id));
    }

    private ReservationResponse toResponse(Reservation r) {
        ReservationResponse res = new ReservationResponse();
        res.setId(r.getId());
        res.setAdherentId(r.getAdherent().getId());
        res.setAdherentNom(r.getAdherent().getPrenom() + " " + r.getAdherent().getNom());
        res.setCoursId(r.getCours().getId());
        res.setCoursTitre(r.getCours().getTitre());
        res.setCoursDateHeure(r.getCours().getDateHeure());
        res.setDateReservation(r.getDateReservation());
        res.setStatut(r.getStatut());
        return res;
    }
}