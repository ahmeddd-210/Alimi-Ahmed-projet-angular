package com.fitclub.fitclub_api.controller;

import com.fitclub.fitclub_api.dto.AdherentRequest;
import com.fitclub.fitclub_api.dto.AdherentResponse;
import com.fitclub.fitclub_api.service.AdherentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/adherents")
@Tag(name = "Adhérents", description = "Gestion des adhérents du club")
public class AdherentController {

    private final AdherentService service;

    public AdherentController(AdherentService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Liste tous les adhérents")
    @ApiResponse(responseCode = "200", description = "Liste des adhérents")
    public List<AdherentResponse> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupère un adhérent par son id")
    @ApiResponse(responseCode = "200", description = "Adhérent trouvé")
    @ApiResponse(responseCode = "404", description = "Adhérent introuvable", content = @Content)
    public AdherentResponse getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Crée un adhérent")
    @ApiResponse(responseCode = "201", description = "Adhérent créé")
    @ApiResponse(responseCode = "400", description = "Données invalides", content = @Content)
    @ApiResponse(responseCode = "404", description = "Abonnement introuvable", content = @Content)
    @ApiResponse(responseCode = "409", description = "Email déjà utilisé", content = @Content)
    public AdherentResponse create(@Valid @RequestBody AdherentRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modifie un adhérent")
    @ApiResponse(responseCode = "200", description = "Adhérent modifié")
    @ApiResponse(responseCode = "400", description = "Données invalides", content = @Content)
    @ApiResponse(responseCode = "404", description = "Adhérent ou abonnement introuvable", content = @Content)
    @ApiResponse(responseCode = "409", description = "Email déjà utilisé", content = @Content)
    public AdherentResponse update(@PathVariable Long id, @Valid @RequestBody AdherentRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Supprime un adhérent")
    @ApiResponse(responseCode = "204", description = "Adhérent supprimé")
    @ApiResponse(responseCode = "404", description = "Adhérent introuvable", content = @Content)
    @ApiResponse(responseCode = "409", description = "Adhérent ayant des réservations", content = @Content)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
