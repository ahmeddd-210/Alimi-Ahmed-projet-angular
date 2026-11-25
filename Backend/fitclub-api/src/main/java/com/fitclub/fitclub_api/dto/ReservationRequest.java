package com.fitclub.fitclub_api.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(description = "Données pour réserver un cours")
public class ReservationRequest {

    @NotNull(message = "L'adhérent est obligatoire")
    @Schema(example = "1")
    private Long adherentId;

    @NotNull(message = "Le cours est obligatoire")
    @Schema(example = "1")
    private Long coursId;
}