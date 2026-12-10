package com.backend.benxere.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PublicTicketLookupResponse {
    private String email;
    private String message;
    private List<TicketItem> bookings;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TicketItem {
        private Integer bookingId;
        private String bookingReference;
        private String bookingStatus;
        private Double totalPrice;
        private Timestamp bookingDate;
        private LocalDateTime departureTime;
        private LocalDateTime arrivalTime;
        private String routeName;
        private String companyName;
        private List<String> seatNumbers;
        private String pickUpLocationName;
        private String dropOffLocationName;
        private Integer paymentId;
        private String paymentStatus;
        private String paymentMethod;
        private String paymentTransactionId;
    }
}
