package com.backend.benxere.controller;

import com.backend.benxere.dto.request.ApiResponse;
import com.backend.benxere.dto.request.PublicTicketLookupRequest;
import com.backend.benxere.dto.response.PublicContentResponse;
import com.backend.benxere.dto.response.PublicTicketLookupResponse;
import com.backend.benxere.service.PublicPortalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {
    private final PublicPortalService publicPortalService;

    @GetMapping("/content")
    public ApiResponse<PublicContentResponse> getContent() {
        return ApiResponse.<PublicContentResponse>builder()
                .result(publicPortalService.getContent())
                .build();
    }

    @GetMapping("/news/{slug}")
    public ApiResponse<PublicContentResponse.NewsArticle> getNewsArticle(@PathVariable String slug) {
        PublicContentResponse.NewsArticle article = publicPortalService.getNewsArticle(slug);
        if (article == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "News article not found");
        }

        return ApiResponse.<PublicContentResponse.NewsArticle>builder()
                .result(article)
                .build();
    }

    @PostMapping("/ticket-lookup")
    @ResponseStatus(HttpStatus.OK)
    public ApiResponse<PublicTicketLookupResponse> lookupTickets(@Valid @RequestBody PublicTicketLookupRequest request) {
        return ApiResponse.<PublicTicketLookupResponse>builder()
                .result(publicPortalService.lookupTickets(request.getEmail(), request.getBookingReference()))
                .build();
    }
}
