package com.fitclub.fitclub_api.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Schema(description = "Données pour créer ou modifier un adhérent")
public class AdherentRequest {

    @NotBlank(message = "Le nom est obligatoire")
    @Size(max = 100)
    @Schema(example = "Ben Ali")
    private String nom;

    @NotBlank(message = "Le prénom est obligatoire")
    @Size(max = 100)
    @Schema(example = "Sarra")
    private String prenom;

    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "Email invalide")
    @Schema(example = "sarra@mail.com")
    private String email;

    @Size(max = 20)
    @Schema(example = "22123456")
    private String telephone;

    @Past(message = "La date de naissance doit être dans le passé")
    @Schema(example = "2000-05-15")
    private LocalDate dateNaissance;

    @Schema(description = "Id de l'abonnement choisi (facultatif)", example = "1")
    private Long abonnementId;
}