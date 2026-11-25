package com.fitclub.fitclub_api.controller;

import com.fitclub.fitclub_api.dto.CoursRequest;
import com.fitclub.fitclub_api.entity.Cours;
import com.fitclub.fitclub_api.service.CoursService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cours")
@Tag(name = "Cours", description = "Planning des cours du club")
public class CoursController {

    private final CoursService service;

    public CoursController(CoursService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Liste tous les cours")
    @ApiResponse(responseCode = "200", description = "Liste des cours")
    public List<Cours> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupère un cours par son id")
    @ApiResponse(responseCode = "200", description = "Cours trouvé")
    @ApiResponse(responseCode = "404", description = "Cours introuvable", content = @Content)
    public Cours getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Crée un cours")
    @ApiResponse(responseCode = "201", description = "Cours créé")
    @ApiResponse(responseCode = "400", description = "Données invalides", content = @Content)
    public Cours create(@Valid @RequestBody CoursRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Modifie un cours")
    @ApiResponse(responseCode = "200", description = "Cours modifié")
    @ApiResponse(responseCode = "400", description = "Données invalides", content = @Content)
    @ApiResponse(responseCode = "404", description = "Cours introuvable", content = @Content)
    public Cours update(@PathVariable Long id, @Valid @RequestBody CoursRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Supprime un cours")
    @ApiResponse(responseCode = "204", description = "Cours supprimé")
    @ApiResponse(responseCode = "404", description = "Cours introuvable", content = @Content)
    @ApiResponse(responseCode = "409", description = "Cours ayant des réservations", content = @Content)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}