package com.sergiovelasco.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.List;

public final class PortfolioDTOs {

    private PortfolioDTOs() {}

    public record ProfileDTO(
            String fullName,
            String firstName,
            String lastName,
            String headline,
            String roleLine,
            String location,
            String availability,
            String phone,
            String email,
            String linkedinUrl,
            String linkedinLabel,
            String githubUrl,
            String githubLabel,
            String summary,
            String aboutLead,
            String aboutBody
    ) {}

    public record HighlightMetric(String value, String label, String detail) {}

    public record ExperienceDTO(
            String id,
            String role,
            String company,
            String companySubtitle,
            String period,
            String modality,
            List<String> highlights,
            List<String> stack
    ) {}

    public record ProjectDTO(
            String id,
            String category,
            String categoryLabel,
            String status,
            String title,
            String context,
            String summary,
            String architectureNote,
            List<String> deliverables,
            List<String> stack,
            String repoUrl,
            String demoUrl,
            String imageUrl,
            String imageAlt
    ) {}

    public record SkillCategoryDTO(String id, String title, List<String> items) {}

    public record EducationDTO(
            String degree,
            String specialty,
            String institution,
            String graduationYear,
            String recognition
    ) {}

    public record LanguageProficiencyDTO(String name, String level) {}

    public record CertificationDTO(
            String id,
            String title,
            String issuer,
            String issuerKey,
            String issuedDate,
            String credentialId,
            String credentialUrl,
            String summary,
            List<String> skills
    ) {}

    public record LinkedInPostDTO(
            String id,
            String title,
            String topic,
            String author,
            String publishedAt,
            String summary,
            List<String> images,
            String embedUrl,
            String postUrl,
            Integer height
    ) {}

    public record PortfolioDTO(
            String lang,
            String apiContractVersion,
            ProfileDTO profile,
            List<HighlightMetric> highlights,
            List<ExperienceDTO> experiences,
            List<ProjectDTO> projects,
            List<SkillCategoryDTO> skillCategories,
            List<CertificationDTO> certifications,
            List<LinkedInPostDTO> linkedinPosts,
            EducationDTO education,
            List<LanguageProficiencyDTO> languages
    ) {}

    public record ContactRequestDTO(
            @NotBlank @Size(max = 100) String name,
            @NotBlank @Email @Size(max = 150) String email,
            @NotBlank @Size(max = 160) String subject,
            @NotBlank @Size(min = 8, max = 2000) String message
    ) {}

    public record ContactResponseDTO(
            String id,
            String status,
            String receivedAt,
            String message
    ) {}
}
