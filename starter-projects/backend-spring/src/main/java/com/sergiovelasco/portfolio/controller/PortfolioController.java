package com.sergiovelasco.portfolio.controller;

import com.sergiovelasco.portfolio.dto.PortfolioDTOs.ContactRequestDTO;
import com.sergiovelasco.portfolio.dto.PortfolioDTOs.ContactResponseDTO;
import com.sergiovelasco.portfolio.dto.PortfolioDTOs.PortfolioDTO;
import com.sergiovelasco.portfolio.service.PortfolioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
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
                "endpoints", List.of("/api/v1/health", "/api/v1/portfolio?lang=es|en", "/api/v1/contact"),
                "timestamp", Instant.now().toString()
        ));
    }

    @GetMapping("/portfolio")
    public ResponseEntity<PortfolioDTO> getPortfolio(
            @RequestParam(defaultValue = "es") String lang) {
        return ResponseEntity.ok(portfolioService.findByLanguage(lang));
    }

    @PostMapping("/contact")
    public ResponseEntity<ContactResponseDTO> submitContact(
            @Valid @RequestBody ContactRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(portfolioService.saveContactMessage(request));
    }
}
