package com.sergiovelasco.portfolio.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:3000"})
public class PortfolioController {

    private final PortfolioService portfolioService;

    public PortfolioController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "service", "sergio-velasco-portfolio-api",
            "timestamp", Instant.now().toString()
        ));
    }

    @GetMapping("/portfolio")
    public ResponseEntity<PortfolioDTO> getPortfolio(
            @RequestParam(defaultValue = "es") String lang) {
        String normalizedLang = "en".equalsIgnoreCase(lang) ? "en" : "es";
        return ResponseEntity.ok(portfolioService.findByLanguage(normalizedLang));
    }

    @PostMapping("/contact")
    public ResponseEntity<ContactResponseDTO> submitContact(
            @Valid @RequestBody ContactRequestDTO request) {
        portfolioService.saveContactMessage(request);
        ContactResponseDTO response = new ContactResponseDTO(
            UUID.randomUUID().toString(),
            "RECEIVED",
            Instant.now().toString(),
            "Mensaje recibido correctamente en Spring Boot API."
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    public record ContactRequestDTO(
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email @Size(max = 150) String email,
        @NotBlank @Size(max = 160) String subject,
        @NotBlank @Size(max = 2000) String message
    ) {}

    public record ContactResponseDTO(
        String id,
        String status,
        String receivedAt,
        String message
    ) {}

    public record PortfolioDTO(
        String lang,
        String apiContractVersion,
        Map<String, Object> profile,
        List<Map<String, Object>> experiences,
        List<Map<String, Object>> projects
    ) {}
}
