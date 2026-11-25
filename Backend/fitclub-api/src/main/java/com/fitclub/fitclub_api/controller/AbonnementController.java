package com.fitclub.fitclub_api.controller;

import com.fitclub.fitclub_api.entity.Abonnement;
import com.fitclub.fitclub_api.service.AbonnementService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/abonnements")
@Tag(name = "Abonnements", description = "Gestion des types d'abonnement")
public class AbonnementController {

    private final AbonnementService service;

    public AbonnementController(AbonnementService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Liste tous les abonnements")
    @ApiResponse(responseCode = "200", description = "Liste des abonnements")
    public List<Abonnement> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupère un abonnement par son id")
    @ApiResponse(responseCode = "200", description = "Abonnement trouvé")
    @ApiResponse(responseCode = "404", description = "Abonnement introuvable", content = @io.swagger.v3.oas.annotations.media.Content)
    public Abonnement getById(@Parameter(description = "Id de l'abonnement") @PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Crée un abonnement")
    @ApiResponse(responseCode = "201", description = "Abonnement créé")
    @ApiResponse(responseCode = "400", description = "Données invalides", content = @io.swagger.v3.oas.annotations.media.Content)
    public Abonnement create(@Valid @RequestBody Abonnement abonnement) {
        return service.create(abonnement);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modifie un abonnement")
    @ApiResponse(responseCode = "200", description = "Abonnement modifié")
    @ApiResponse(responseCode = "400", description = "Données invalides", content = @io.swagger.v3.oas.annotations.media.Content)
    @ApiResponse(responseCode = "404", description = "Abonnement introuvable", content = @io.swagger.v3.oas.annotations.media.Content)
    public Abonnement update(@PathVariable Long id, @Valid @RequestBody Abonnement abonnement) {
        return service.update(id, abonnement);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Supprime un abonnement")
    @ApiResponse(responseCode = "204", description = "Abonnement supprimé")
    @ApiResponse(responseCode = "404", description = "Abonnement introuvable", content = @io.swagger.v3.oas.annotations.media.Content)
    @ApiResponse(responseCode = "409", description = "Abonnement utilisé par des adhérents", content = @io.swagger.v3.oas.annotations.media.Content)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}