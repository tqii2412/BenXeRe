package com.backend.benxere.service;

import com.backend.benxere.dto.response.PublicContentResponse;
import com.backend.benxere.dto.response.PublicTicketLookupResponse;

public interface PublicPortalService {
    PublicContentResponse getContent();
    PublicContentResponse.NewsArticle getNewsArticle(String slug);
    PublicTicketLookupResponse lookupTickets(String email, String bookingReference);
}
