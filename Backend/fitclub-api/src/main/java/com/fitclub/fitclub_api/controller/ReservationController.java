package com.fitclub.fitclub_api.controller;

import com.fitclub.fitclub_api.dto.ReservationRequest;
import com.fitclub.fitclub_api.dto.ReservationResponse;
import com.fitclub.fitclub_api.service.ReservationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
@Tag(name = "Réservations", description = "Réservation des cours par les adhérents")
public class ReservationController {

    private final ReservationService service;

    public ReservationController(ReservationService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Liste les réservations (filtrables par adhérent ou par cours)")
    @ApiResponse(responseCode = "200", description = "Liste des réservations")
    public List<ReservationResponse> getAll(@RequestParam(required = false) Long adherentId,
                                            @RequestParam(required = false) Long coursId) {
        return service.find(adherentId, coursId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupère une réservation par son id")
    @ApiResponse(responseCode = "200", description = "Réservation trouvée")
    @ApiResponse(responseCode = "404", description = "Réservation introuvable", content = @Content)
    public ReservationResponse getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Réserve un cours pour un adhérent")
    @ApiResponse(responseCode = "201", description = "Réservation créée")
    @ApiResponse(responseCode = "400", description = "Données invalides ou cours déjà passé", content = @Content)
    @ApiResponse(responseCode = "404", description = "Adhérent ou cours introuvable", content = @Content)
    @ApiResponse(responseCode = "409", description = "Cours complet ou déjà réservé", content = @Content)
    public ReservationResponse create(@Valid @RequestBody ReservationRequest request) {
        return service.create(request);
    }

    @PatchMapping("/{id}/cancel")
    @Operation(summary = "Annule une réservation (libère la place)")
    @ApiResponse(responseCode = "200", description = "Réservation annulée")
    @ApiResponse(responseCode = "404", description = "Réservation introuvable", content = @Content)
    public ReservationResponse cancel(@PathVariable Long id) {
        return service.cancel(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Supprime définitivement une réservation")
    @ApiResponse(responseCode = "204", description = "Réservation supprimée")
    @ApiResponse(responseCode = "404", description = "Réservation introuvable", content = @Content)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/places-restantes/{coursId}")
    @Operation(summary = "Nombre de places restantes pour un cours")
    @ApiResponse(responseCode = "200", description = "Nombre de places restantes")
    @ApiResponse(responseCode = "404", description = "Cours introuvable", content = @Content)
    public Map<String, Long> placesRestantes(@PathVariable Long coursId) {
        return Map.of("placesRestantes", service.placesRestantes(coursId));
    }
}