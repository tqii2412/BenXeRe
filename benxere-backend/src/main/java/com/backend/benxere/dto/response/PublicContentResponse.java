package com.backend.benxere.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PublicContentResponse {
    private List<StatItem> companyStats;
    private List<ContentItem> aboutPillars;
    private List<ContentItem> companyMilestones;
    private List<ContactChannel> contactChannels;
    private List<OfficeLocation> officeLocations;
    private List<FaqSection> faqSections;
    private List<ContentItem> bookingGuideSteps;
    private List<NewsArticle> newsArticles;
    private List<String> supportNotes;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StatItem {
        private String value;
        private String label;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ContentItem {
        private String title;
        private String description;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ContactChannel {
        private String title;
        private String value;
        private String description;
        private String href;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OfficeLocation {
        private String city;
        private String address;
        private String hours;
        private String note;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FaqSection {
        private String title;
        private List<FaqItem> items;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FaqItem {
        private String question;
        private String answer;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class NewsArticle {
        private String slug;
        private String category;
        private String title;
        private String excerpt;
        private String date;
        private String readTime;
        private String image;
        private List<String> body;
    }
}
