package com.fitclub.fitclub_api.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class ReservationResponse {
    private Long id;
    private Long adherentId;
    private String adherentNom;
    private Long coursId;
    private String coursTitre;
    private LocalDateTime coursDateHeure;
    private LocalDateTime dateReservation;
    private String statut;
}