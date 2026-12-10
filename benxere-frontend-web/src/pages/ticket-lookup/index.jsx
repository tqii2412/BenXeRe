import { useContext, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, LoaderCircle, Mail, Search, Ticket } from "lucide-react";
import PublicPageShell from "../../components/layouts/public-page-shell";
import Button from "../../components/core/button";
import { AuthStateContext } from "../../contexts/auth";
import { lookupPublicTickets } from "../../services/public-content-service";

const formatDateTime = (value) => {
  if (!value) {
    return "--";
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleString("vi-VN");
};

const formatCurrency = (value) => {
  if (value === null || value === undefined) {
    return "--";
  }

  return new Intl.NumberFormat("vi-VN").format(value) + "đ";
};

const TicketLookupPage = () => {
  const { isLoggedIn } = useContext(AuthStateContext);
  const [email, setEmail] = useState("");
  const [bookingReference, setBookingReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [response, setResponse] = useState(null);

  const bookings = useMemo(() => {
    if (!Array.isArray(response?.bookings)) {
      return [];
    }

    return response.bookings;
  }, [response]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResponse(null);

    try {
      const result = await lookupPublicTickets({
        email,
        bookingReference,
      });

      setResponse(result);
    } catch (lookupError) {
      console.error("Ticket lookup failed:", lookupError);
      setError("Không thể tra cứu vé lúc này. Vui lòng thử lại sau hoặc liên hệ tổng đài.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicPageShell
      eyebrow="Tra cứu vé"
      title="Tra cứu lại thông tin vé nhanh chóng bằng email và mã tham chiếu"
      description="Nếu bạn đã đăng nhập, hãy vào khu vực Vé của tôi. Nếu bạn đặt vé như khách, có thể tra cứu bằng email và mã tham chiếu BXR."
      actions={[
        { label: "Xem Vé của tôi", to: "/account/orders" },
        { label: "Hướng dẫn đặt vé", to: "/booking-guide", variant: "outline" },
      ]}
    >
      <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="public-section px-6 py-8 md:px-8">
          <span className="section-kicker">Tra cứu bằng email và mã tham chiếu</span>
          <h2 className="mt-5 text-2xl font-extrabold text-secondary-900">
            Kiểm tra lại hành trình, điểm đón trả và trạng thái thanh toán chỉ trong vài bước
          </h2>
          <p className="mt-4 text-sm leading-7 text-secondary-600">
            Bạn có thể nhập email để xem các booking liên quan, hoặc bổ sung mã tham chiếu theo định
            dạng BXR-XXXXXX để lọc nhanh đúng vé cần tra cứu.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-secondary-800">
                Email đã dùng khi đặt vé
              </span>
              <div className="field-shell flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nguoidung@example.com"
                  className="w-full border-none bg-transparent text-sm text-secondary-900 outline-none placeholder:text-secondary-400"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-secondary-800">
                Mã tham chiếu booking (tùy chọn)
              </span>
              <div className="field-shell flex items-center gap-3">
                <Ticket className="h-5 w-5 text-primary-500" />
                <input
                  type="text"
                  value={bookingReference}
                  onChange={(event) => setBookingReference(event.target.value)}
                  placeholder="BXR-000123"
                  className="w-full border-none bg-transparent text-sm text-secondary-900 outline-none placeholder:text-secondary-400"
                />
              </div>
            </label>

            <div className="flex flex-wrap gap-3">
              <Button
                type="submit"
                loading={loading}
                icon={loading ? <LoaderCircle className="h-4 w-4" /> : <Search className="h-4 w-4" />}
              >
                Tra cứu vé
              </Button>
              {isLoggedIn ? (
                <Link
                  to="/account/orders"
                  className="inline-flex items-center justify-center rounded-full border border-primary-300 bg-white px-5 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                >
                  Đã đăng nhập? Xem lịch sử vé
                </Link>
              ) : (
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center rounded-full border border-primary-300 bg-white px-5 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-50"
                >
                  Đăng nhập để xem Vé của tôi
                </Link>
              )}
            </div>
          </form>

          <div className="mt-6 public-section-muted px-5 py-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
              <p className="text-sm leading-7 text-secondary-600">
                Hãy dùng đúng email đã nhập khi đặt vé. Nếu có mã tham chiếu BXR, bạn nên điền thêm để
                kết quả hiển thị nhanh và chính xác hơn.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="public-section-muted px-6 py-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-800">
              Cách tra cứu nhanh nhất
            </div>
            <div className="mt-4 space-y-3">
              <div className="rounded-[1.25rem] border border-white/70 bg-white/90 p-4 text-sm leading-7 text-secondary-600">
                1. Dùng email đã nhập trong lúc đặt vé.
              </div>
              <div className="rounded-[1.25rem] border border-white/70 bg-white/90 p-4 text-sm leading-7 text-secondary-600">
                2. Nếu có mã tham chiếu BXR, hãy nhập thêm để lọc đúng booking cần xem.
              </div>
              <div className="rounded-[1.25rem] border border-white/70 bg-white/90 p-4 text-sm leading-7 text-secondary-600">
                3. Nếu đã có tài khoản, vào ngay khu vực Vé của tôi để xem lịch sử đầy đủ hơn.
              </div>
            </div>
          </div>

          {error ? (
            <div className="public-section px-6 py-6 text-sm leading-7 text-error-600">{error}</div>
          ) : null}

          {response ? (
            <div className="public-section px-6 py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Ticket className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-500">
                    Phản hồi từ hệ thống
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-secondary-900">
                    Kết quả tra cứu vé
                  </div>
                </div>
              </div>

              <p className="mt-5 whitespace-pre-line text-sm leading-7 text-secondary-700">
                {response.message}
              </p>

              {bookings.length ? (
                <div className="mt-6 grid gap-4">
                  {bookings.map((booking) => (
                    <article key={booking.bookingId} className="soft-card">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary-500">
                            Booking #{booking.bookingId}
                          </div>
                          <div className="mt-2 inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-primary-700">
                            {booking.bookingReference}
                          </div>
                          <h3 className="mt-2 text-lg font-extrabold text-secondary-900">
                            {booking.routeName || "Thông tin tuyến đang cập nhật"}
                          </h3>
                        </div>
                        <div className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-primary-700">
                          {booking.bookingStatus || "Đang xử lý"}
                        </div>
                      </div>

                      <div className="mt-5 grid gap-4 text-sm text-secondary-600 md:grid-cols-2">
                        <div>
                          <div className="font-semibold text-secondary-800">Khởi hành</div>
                          <div className="mt-1">{formatDateTime(booking.departureTime)}</div>
                        </div>
                        <div>
                          <div className="font-semibold text-secondary-800">Điểm đón / trả</div>
                          <div className="mt-1">
                            {booking.pickUpLocationName || "--"} / {booking.dropOffLocationName || "--"}
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-secondary-800">Nhà xe</div>
                          <div className="mt-1">{booking.companyName || "--"}</div>
                        </div>
                        <div>
                          <div className="font-semibold text-secondary-800">Tổng tiền</div>
                          <div className="mt-1">{formatCurrency(booking.totalPrice)}</div>
                        </div>
                        <div>
                          <div className="font-semibold text-secondary-800">Thanh toán</div>
                          <div className="mt-1">
                            {booking.paymentMethod || "--"} / {booking.paymentStatus || "--"}
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <div className="font-semibold text-secondary-800">Số ghế</div>
                          <div className="mt-1">
                            {Array.isArray(booking.seatNumbers) && booking.seatNumbers.length
                              ? booking.seatNumbers.join(", ")
                              : "--"}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
    </PublicPageShell>
  );
};

export default TicketLookupPage;
