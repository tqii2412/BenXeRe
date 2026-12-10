package com.backend.benxere.service.impl;

import com.backend.benxere.dto.response.PublicContentResponse;
import com.backend.benxere.dto.response.PublicTicketLookupResponse;
import com.backend.benxere.entity.Booking;
import com.backend.benxere.entity.Payment;
import com.backend.benxere.repository.BookingRepository;
import com.backend.benxere.repository.PaymentRepository;
import com.backend.benxere.service.PublicPortalService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PublicPortalServiceImpl implements PublicPortalService {
    private static final String BOOKING_REFERENCE_PREFIX = "BXR-";

    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;

    @Override
    public PublicContentResponse getContent() {
        return PublicContentResponse.builder()
                .companyStats(buildCompanyStats())
                .aboutPillars(buildAboutPillars())
                .companyMilestones(buildMilestones())
                .contactChannels(buildContactChannels())
                .officeLocations(buildOfficeLocations())
                .faqSections(buildFaqSections())
                .bookingGuideSteps(buildBookingGuideSteps())
                .newsArticles(buildNewsArticles())
                .supportNotes(buildSupportNotes())
                .build();
    }

    @Override
    public PublicContentResponse.NewsArticle getNewsArticle(String slug) {
        return buildNewsArticles().stream()
                .filter(article -> article.getSlug().equalsIgnoreCase(slug))
                .findFirst()
                .orElse(null);
    }

    @Override
    @Transactional(readOnly = true)
    public PublicTicketLookupResponse lookupTickets(String email, String bookingReference) {
        String normalizedEmail = email.trim().toLowerCase(Locale.ROOT);
        Integer bookingIdFilter = parseBookingReference(bookingReference);

        List<Booking> bookings = bookingRepository.findByUser_EmailIgnoreCaseOrderByBookingDateDesc(normalizedEmail);

        if (bookingReference != null && !bookingReference.isBlank() && bookingIdFilter == null) {
            return PublicTicketLookupResponse.builder()
                    .email(normalizedEmail)
                    .message("Mã tham chiếu không hợp lệ. Vui lòng dùng định dạng BXR-XXXXXX hoặc để trống để xem tất cả vé theo email.")
                    .bookings(List.of())
                    .build();
        }

        if (bookingIdFilter != null) {
            bookings = bookings.stream()
                    .filter(booking -> Objects.equals(booking.getBookingId(), bookingIdFilter))
                    .collect(Collectors.toList());
        }

        List<PublicTicketLookupResponse.TicketItem> items = bookings.stream()
                .map(this::mapTicketItem)
                .collect(Collectors.toList());

        String message;
        if (items.isEmpty()) {
            message = "Không tìm thấy vé phù hợp với thông tin bạn đã nhập. Hãy kiểm tra lại email, mã tham chiếu hoặc liên hệ tổng đài 1900 6067 để đối soát.";
        } else if (bookingIdFilter != null) {
            message = "Đã tìm thấy " + items.size() + " vé phù hợp với email và mã tham chiếu bạn cung cấp.";
        } else {
            message = "Đã tìm thấy " + items.size() + " vé gần với email này. Bạn có thể dùng thêm mã tham chiếu để lọc nhanh hơn.";
        }

        return PublicTicketLookupResponse.builder()
                .email(normalizedEmail)
                .message(message)
                .bookings(items)
                .build();
    }

    public static String toBookingReference(Integer bookingId) {
        return BOOKING_REFERENCE_PREFIX + String.format("%06d", bookingId);
    }

    private Integer parseBookingReference(String bookingReference) {
        if (bookingReference == null || bookingReference.isBlank()) {
            return null;
        }

        String normalized = bookingReference.trim().toUpperCase(Locale.ROOT).replace(" ", "");
        if (normalized.startsWith("BXR-")) {
            normalized = normalized.substring(4);
        } else if (normalized.startsWith("BXR")) {
            normalized = normalized.substring(3);
        }

        if (!normalized.matches("\\d+")) {
            return null;
        }

        try {
            return Integer.parseInt(normalized);
        } catch (NumberFormatException exception) {
            return null;
        }
    }

    private PublicTicketLookupResponse.TicketItem mapTicketItem(Booking booking) {
        Optional<Payment> paymentOptional = paymentRepository.findByRelatedEntityIdAndEntityType(booking.getBookingId(), "BOOKING");

        String routeName = null;
        String companyName = null;
        if (booking.getSchedule() != null) {
            if (booking.getSchedule().getRoute() != null) {
                routeName = booking.getSchedule().getRoute().getOrigin() + " - " + booking.getSchedule().getRoute().getDestination();
            }
            if (booking.getSchedule().getBus() != null) {
                companyName = booking.getSchedule().getBus().getCompanyName();
            }
        }

        return PublicTicketLookupResponse.TicketItem.builder()
                .bookingId(booking.getBookingId())
                .bookingReference(toBookingReference(booking.getBookingId()))
                .bookingStatus(booking.getStatus() != null ? booking.getStatus().name() : null)
                .totalPrice(booking.getTotalPrice())
                .bookingDate(booking.getBookingDate())
                .departureTime(booking.getSchedule() != null ? booking.getSchedule().getDepartureTime() : null)
                .arrivalTime(booking.getSchedule() != null ? booking.getSchedule().getArrivalTime() : null)
                .routeName(routeName)
                .companyName(companyName)
                .seatNumbers(booking.getSeats() != null
                        ? booking.getSeats().stream().map(seat -> seat.getSeatNumber()).collect(Collectors.toList())
                        : List.of())
                .pickUpLocationName(booking.getPickUpLocation() != null ? booking.getPickUpLocation().getName() : null)
                .dropOffLocationName(booking.getDropOffLocation() != null ? booking.getDropOffLocation().getName() : null)
                .paymentId(paymentOptional.map(Payment::getPaymentId).orElse(null))
                .paymentStatus(paymentOptional.map(payment -> payment.getPaymentStatus().name()).orElse(null))
                .paymentMethod(paymentOptional.map(payment -> payment.getPaymentMethod().name()).orElse(null))
                .paymentTransactionId(paymentOptional.map(Payment::getTransId).orElse(null))
                .build();
    }

    private List<PublicContentResponse.StatItem> buildCompanyStats() {
        return List.of(
                PublicContentResponse.StatItem.builder().value("24/7").label("Hỗ trợ đặt vé và giải đáp hành trình mỗi ngày").build(),
                PublicContentResponse.StatItem.builder().value("4 phương thức").label("Thanh toán thuận tiện ngay trong quá trình đặt vé").build(),
                PublicContentResponse.StatItem.builder().value("1 tài khoản").label("Theo dõi lịch sử đặt vé và trạng thái thanh toán rõ ràng").build()
        );
    }

    private List<PublicContentResponse.ContentItem> buildAboutPillars() {
        return List.of(
                PublicContentResponse.ContentItem.builder().title("Đặt vé nhanh và dễ hiểu").description("Thông tin tuyến xe, giờ khởi hành, giá vé và số ghế trống được sắp xếp rõ để bạn chọn chuyến nhanh hơn.").build(),
                PublicContentResponse.ContentItem.builder().title("Phục vụ đúng nhu cầu đi lại").description("Mỗi trang đều ưu tiên các nhu cầu thực tế như tra cứu vé, xem lịch trình, thanh toán và nhận hỗ trợ khi cần.").build(),
                PublicContentResponse.ContentItem.builder().title("Đồng nhất từ tìm chuyến đến nhận vé").description("Từ trang chủ, lịch trình, xác nhận đặt vé đến khu vực tài khoản đều dùng cùng một cách trình bày dễ theo dõi.").build()
        );
    }

    private List<PublicContentResponse.ContentItem> buildMilestones() {
        return List.of(
                PublicContentResponse.ContentItem.builder().title("Tìm chuyến và chọn lịch trình").description("Hành khách có thể bắt đầu từ trang chủ hoặc trang lịch trình để chọn tuyến phù hợp theo ngày đi, điểm đón và số ghế.").build(),
                PublicContentResponse.ContentItem.builder().title("Xác nhận thông tin và thanh toán").description("Toàn bộ luồng đặt vé được giữ gọn theo thứ tự: chọn ghế, điền thông tin, chọn điểm đón trả và hoàn tất thanh toán.").build(),
                PublicContentResponse.ContentItem.builder().title("Tra cứu và quản lý vé").description("Sau khi đặt vé, bạn có thể xem lại lịch sử đơn hàng, trạng thái thanh toán và chi tiết chuyến đi trong tài khoản hoặc trang tra cứu vé.").build(),
                PublicContentResponse.ContentItem.builder().title("Hỗ trợ trước và sau chuyến đi").description("Website duy trì các trang liên hệ, FAQ, tin tức và hướng dẫn đặt vé để hành khách dễ tra cứu thông tin khi cần.").build()
        );
    }

    private List<PublicContentResponse.ContactChannel> buildContactChannels() {
        return List.of(
                PublicContentResponse.ContactChannel.builder().title("Tổng đài đặt vé").value("1900 6067").description("Hỗ trợ tìm chuyến, giữ chỗ, thanh toán và giải đáp các vấn đề phát sinh trong hành trình.").href("tel:19006067").build(),
                PublicContentResponse.ContactChannel.builder().title("Email hỗ trợ").value("hotro@benxere.vn").description("Phù hợp khi cần gửi thông tin vé, xác nhận giao dịch hoặc yêu cầu hỗ trợ chi tiết hơn.").href("mailto:hotro@benxere.vn").build(),
                PublicContentResponse.ContactChannel.builder().title("Hỗ trợ trực tuyến").value("Liên hệ qua website").description("Gửi yêu cầu hỗ trợ trực tiếp trên website để được hướng dẫn nhanh về đặt vé, tra cứu hoặc thay đổi thông tin.").href("/contact").build()
        );
    }

    private List<PublicContentResponse.OfficeLocation> buildOfficeLocations() {
        return List.of(
                PublicContentResponse.OfficeLocation.builder().city("TP. Hồ Chí Minh").address("231-233 Lê Hồng Phong, Phường 4, Quận 5").hours("05:30 - 22:00").note("Điểm hỗ trợ ưu tiên cho các tuyến miền Nam và đường dài.").build(),
                PublicContentResponse.OfficeLocation.builder().city("Đà Nẵng").address("201-203 Tôn Đức Thắng, Hòa Minh, Liên Chiểu").hours("06:00 - 21:30").note("Hỗ trợ đón trả, đối soát và hướng dẫn hành khách trên các tuyến Trung bộ.").build(),
                PublicContentResponse.OfficeLocation.builder().city("Hà Nội").address("Khu vực bến xe và phòng vé đối tác theo từng tuyến").hours("06:00 - 21:00").note("Thông tin điểm đón trả cụ thể sẽ hiển thị theo từng chuyến trong quá trình đặt vé.").build()
        );
    }

    private List<PublicContentResponse.FaqSection> buildFaqSections() {
        return List.of(
                PublicContentResponse.FaqSection.builder()
                        .title("Đặt vé và giữ chỗ")
                        .items(List.of(
                                PublicContentResponse.FaqItem.builder().question("Tôi có thể đặt vé trên web theo những cách nào?").answer("Bạn có thể tìm chuyến trên trang Lịch trình, chọn ghế, điền thông tin hành khách và thanh toán bằng các phương thức đang mở trên hệ thống.").build(),
                                PublicContentResponse.FaqItem.builder().question("Tại sao trang thanh toán chỉ hiện 4 phương thức?").answer("Hiện tại hệ thống hỗ trợ thanh toán bằng CASH, ZALOPAY, MOMO và VNPAY. Chỉ các phương thức đang giao dịch được mới hiển thị trong màn hình thanh toán.").build(),
                                PublicContentResponse.FaqItem.builder().question("Nếu giữ chỗ online thì tôi có bao lâu để thanh toán?").answer("Thời gian giữ chỗ được hiển thị trên màn hình thanh toán. Khi hết hạn, bạn cần đặt lại để lấy phiên giao dịch mới.").build()
                        ))
                        .build(),
                PublicContentResponse.FaqSection.builder()
                        .title("Tra cứu và quản lý vé")
                        .items(List.of(
                                PublicContentResponse.FaqItem.builder().question("Tôi đã đăng nhập thì xem vé ở đâu?").answer("Bạn có thể vào khu vực Tài khoản > Vé của tôi để xem lịch sử đặt vé, tình trạng thanh toán và các chi tiết liên quan.").build(),
                                PublicContentResponse.FaqItem.builder().question("Khách chưa đăng nhập có tra cứu được vé không?").answer("Có. Bạn có thể tra cứu vé bằng email đã dùng khi đặt và mã tham chiếu BXR. Nếu để trống mã tham chiếu, hệ thống sẽ hiển thị các vé gắn với email đó.").build(),
                                PublicContentResponse.FaqItem.builder().question("Nếu không tìm thấy vé thì sao?").answer("Hãy kiểm tra lại email đã dùng khi đặt vé, thử lại với mã tham chiếu BXR-XXXXXX nếu có, hoặc liên hệ tổng đài để đối soát thông tin giao dịch.").build()
                        ))
                        .build(),
                PublicContentResponse.FaqSection.builder()
                        .title("Hoàn tiền và hỗ trợ")
                        .items(List.of(
                                PublicContentResponse.FaqItem.builder().question("Tôi có thể hủy chuyến và hoàn tiền trên web không?").answer("Chính sách hủy/đổi chuyến phụ thuộc vào từng nhà xe và trạng thái đơn. Bạn nên liên hệ tổng đài hoặc phòng vé để được hướng dẫn cho trường hợp cụ thể.").build(),
                                PublicContentResponse.FaqItem.builder().question("Nếu thanh toán thành công nhưng chưa thấy vé?").answer("Trước hết, vào trang Vé của tôi nếu đã đăng nhập. Nếu bạn đặt vé như khách, thử tra cứu bằng email và mã tham chiếu trên trang Tra cứu vé hoặc gửi thông tin thanh toán cho bộ phận hỗ trợ.").build()
                        ))
                        .build()
        );
    }

    private List<PublicContentResponse.ContentItem> buildBookingGuideSteps() {
        return List.of(
                PublicContentResponse.ContentItem.builder().title("Tìm chuyến phù hợp").description("Chọn điểm đi, điểm đến, ngày khởi hành và số lượng ghế ngay tại hero search trên trang chủ hoặc trang Lịch trình.").build(),
                PublicContentResponse.ContentItem.builder().title("Chọn chuyến và vị trí ngồi").description("So sánh giờ khởi hành, giá vé, loại xe, số ghế trống và mở chi tiết để chọn chuyến phù hợp nhất.").build(),
                PublicContentResponse.ContentItem.builder().title("Xác nhận thông tin hành khách").description("Điền tên, số điện thoại, email, điểm đón và điểm trả. Hệ thống sẽ tính tổng tiền và kiểm tra số ghế khả dụng.").build(),
                PublicContentResponse.ContentItem.builder().title("Thanh toán theo kênh được hỗ trợ").description("Chọn CASH, ZALOPAY, MOMO hoặc VNPAY tùy theo nhu cầu. Đây là các phương thức đang sẵn sàng cho giao dịch trên hệ thống.").build(),
                PublicContentResponse.ContentItem.builder().title("Theo dõi kết quả và lịch sử đơn").description("Sau khi thanh toán, người dùng được điều hướng đến trang kết quả và có thể xem lại trong khu vực Tài khoản.").build()
        );
    }

    private List<PublicContentResponse.NewsArticle> buildNewsArticles() {
        return List.of(
                PublicContentResponse.NewsArticle.builder()
                        .slug("luu-y-truoc-gio-khoi-hanh")
                        .category("Cẩm nang di chuyển")
                        .title("Những lưu ý quan trọng trước giờ khởi hành")
                        .excerpt("Chuẩn bị sớm giấy tờ, kiểm tra điểm đón và đến đúng giờ sẽ giúp hành trình thuận lợi hơn, nhất là trên các tuyến đường dài.")
                        .date("2026-03-20")
                        .readTime("5 phút đọc")
                        .image("/bxs-dalat.webp")
                        .body(List.of(
                                "Trước khi lên xe, bạn nên kiểm tra lại giờ khởi hành, điểm đón và số ghế đã đặt để tránh nhầm lẫn trong giờ cao điểm.",
                                "Với các tuyến đường dài hoặc có trung chuyển, hãy có mặt sớm từ 15 đến 30 phút để làm thủ tục và nhận hướng dẫn từ nhân viên hỗ trợ.",
                                "Nếu cần thay đổi thông tin liên hệ hoặc chưa nhận được xác nhận vé, bạn nên liên hệ tổng đài sớm để được kiểm tra trước giờ xe chạy."
                        ))
                        .build(),
                PublicContentResponse.NewsArticle.builder()
                        .slug("kinh-nghiem-dat-ve-online")
                        .category("Hướng dẫn đặt vé")
                        .title("Kinh nghiệm đặt vé online nhanh và an tâm hơn")
                        .excerpt("Chọn đúng ngày đi, kiểm tra kỹ điểm đón trả và hoàn tất thanh toán trong thời gian giữ chỗ sẽ giúp bạn đặt vé thuận lợi hơn.")
                        .date("2026-03-19")
                        .readTime("4 phút đọc")
                        .image("/bxs-daklak.webp")
                        .body(List.of(
                                "Khi tìm chuyến, bạn nên kiểm tra kỹ ngày khởi hành, điểm đi, điểm đến và số ghế cần đặt trước khi chuyển sang bước chọn chuyến.",
                                "Ở bước thanh toán, hãy ưu tiên hoàn tất giao dịch ngay khi đã chốt thông tin để tránh hết thời gian giữ chỗ hoặc thay đổi tình trạng ghế.",
                                "Sau khi đặt vé thành công, bạn nên lưu lại email xác nhận hoặc mã tham chiếu để tra cứu nhanh khi cần."
                        ))
                        .build(),
                PublicContentResponse.NewsArticle.builder()
                        .slug("meo-tra-cuu-ve-nhanh")
                        .category("Hỗ trợ hành khách")
                        .title("Mẹo tra cứu vé nhanh khi cần xem lại thông tin chuyến đi")
                        .excerpt("Bạn có thể tra cứu lại vé theo email và mã tham chiếu để kiểm tra giờ đi, điểm đón trả và tình trạng thanh toán.")
                        .date("2026-03-18")
                        .readTime("6 phút đọc")
                        .image("/bxr-songhan.webp")
                        .body(List.of(
                                "Nếu bạn đã có tài khoản, khu vực Vé của tôi là nơi thuận tiện nhất để xem lại lịch sử đặt vé và tình trạng các giao dịch gần đây.",
                                "Trong trường hợp đặt vé như khách, hãy dùng email đã nhập khi mua vé và mã tham chiếu BXR để tra cứu lại booking cần xem.",
                                "Nếu thông tin chưa hiển thị đúng hoặc không tìm thấy vé, tổng đài hỗ trợ có thể giúp bạn đối soát lại giao dịch và hành trình."
                        ))
                        .build()
        );
    }

    private List<String> buildSupportNotes() {
        return List.of(
                "Nếu bạn đã có tài khoản, nên đăng nhập trước khi đặt vé để lịch sử giao dịch và thông tin hành trình được lưu tập trung hơn.",
                "Tra cứu vé hiện hỗ trợ email và mã tham chiếu BXR. Nếu để trống mã, hệ thống sẽ hiển thị các vé gắn với email đã nhập.",
                "Khi cần hỗ trợ gấp trước giờ khởi hành, hãy chuẩn bị sẵn mã tham chiếu hoặc thông tin giao dịch để tổng đài hỗ trợ nhanh hơn."
        );
    }
}
