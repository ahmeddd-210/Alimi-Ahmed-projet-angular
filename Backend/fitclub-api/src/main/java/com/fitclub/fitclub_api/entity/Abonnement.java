package com.fitclub.fitclub_api.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "abonnements")
@Getter
@Setter
@NoArgsConstructor
@Schema(description = "Un type d'abonnement proposé par le club")
public class Abonnement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Identifiant unique", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 100)
    @Schema(description = "Nom de l'abonnement", example = "Mensuel")
    private String nom;

    @NotNull(message = "Le prix est obligatoire")
    @Positive(message = "Le prix doit être positif")
    @Schema(description = "Prix en TND", example = "50.0")
    private Double prix;

    @NotNull(message = "La durée est obligatoire")
    @Positive(message = "La durée doit être positive")
    @Schema(description = "Durée en mois", example = "1")
    private Integer dureeMois;

    @Size(max = 500)
    @Schema(description = "Description facultative", example = "Accès illimité à la salle")
    private String description;
}