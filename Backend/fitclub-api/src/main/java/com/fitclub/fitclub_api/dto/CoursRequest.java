package com.fitclub.fitclub_api.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Schema(description = "Données pour créer ou modifier un cours")
public class CoursRequest {

    @NotBlank(message = "Le titre est obligatoire")
    @Size(max = 100)
    @Schema(example = "Yoga")
    private String titre;

    @NotBlank(message = "Le coach est obligatoire")
    @Size(max = 100)
    @Schema(example = "Karim Trabelsi")
    private String coach;

    @Size(max = 50)
    @Schema(example = "Salle A")
    private String salle;

    @NotNull(message = "La date et l'heure sont obligatoires")
    @Future(message = "Le cours doit être programmé dans le futur")
    @Schema(example = "2030-06-15T18:00:00")
    private LocalDateTime dateHeure;

    @NotNull(message = "La durée est obligatoire")
    @Min(value = 15, message = "La durée minimale est de 15 minutes")
    @Max(value = 240, message = "La durée maximale est de 240 minutes")
    @Schema(example = "60")
    private Integer dureeMinutes;

    @NotNull(message = "La capacité est obligatoire")
    @Min(value = 1, message = "La capacité minimale est de 1")
    @Schema(example = "20")
    private Integer capaciteMax;

    @Pattern(regexp = "DEBUTANT|INTERMEDIAIRE|AVANCE",
             message = "Niveau accepté : DEBUTANT, INTERMEDIAIRE ou AVANCE")
    @Schema(example = "DEBUTANT")
    private String niveau;
}