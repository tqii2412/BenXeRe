import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BusFront,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Clock3,
  CreditCard,
  ExternalLink,
  MapPin,
  RefreshCw,
  Ticket,
} from "lucide-react";
import AccountSidebarLayout from "../../components/layouts/account-sidebar-layout";
import Button from "../../components/core/button";
import { getBookingsByCurrentUser } from "../../services/booking-service";
import { getScheduleById } from "../../services/schedule-service";
import { getSeatById } from "../../services/seat-service";
import {
  getPaymentMethodDetails,
  getPaymentStatusMeta,
  PAYMENT_METHODS,
} from "../../services/payment-service";
import { getLocationNameByCode } from "../../utils/load-location";
import { getBusImageUrl } from "../../constants/common";

const unwrapPayload = (payload) => payload?.result ?? payload?.data ?? payload ?? null;

const formatCurrency = (amount) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const formatDateTime = (value) => {
  if (!value) return "Chưa cập nhật";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Chưa cập nhật";
  return date.toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const formatDateOnly = (value) => {
  if (!value) return "Chưa cập nhật";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Chưa cập nhật";
  return date.toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const getRouteLabel = (schedule) => {
  const originRaw = schedule?.route?.originName || schedule?.route?.origin || "";
  const destinationRaw = schedule?.route?.destinationName || schedule?.route?.destination || "";
  const origin = getLocationNameByCode(originRaw) || originRaw || "Chưa rõ điểm đi";
  const destination = getLocationNameByCode(destinationRaw) || destinationRaw || "Chưa rõ điểm đến";
  return { origin, destination };
};

const getBookingStatusMeta = (status) => {
  switch ((status || "").toUpperCase()) {
    case "PENDING":
      return { label: "Đang giữ chỗ", className: "bg-orange-50 text-orange-700 ring-1 ring-orange-200" };
    case "CONFIRMED":
    case "COMPLETED":
      return { label: "Đã xác nhận", className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" };
    case "CANCELLED":
      return { label: "Đã hủy", className: "bg-rose-50 text-rose-700 ring-1 ring-rose-200" };
    default:
      return { label: status || "Chưa xác định", className: "bg-slate-100 text-slate-700 ring-1 ring-slate-200" };
  }
};

const FilterTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "all", label: "Tất cả" },
    { id: "current", label: "Đang giữ chỗ" },
    { id: "completed", label: "Đã xác nhận" },
    { id: "cancelled", label: "Đã hủy" },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            activeTab === tab.id
              ? "bg-primary-500 text-white shadow-md shadow-primary-200"
              : "bg-white text-slate-600 ring-1 ring-primary-100 hover:bg-primary-50"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

const OrderCard = ({ booking }) => {
  const [expanded, setExpanded] = useState(false);
  const [schedule, setSchedule] = useState(null);
  const [seatDetails, setSeatDetails] = useState([]);
  const [loadingDetails, setLoadingDetails] = useState(true);

  const safeBooking = {
    bookingId: booking?.bookingId,
    status: booking?.status || "PENDING",
    bookingDate: booking?.bookingDate,
    totalPrice: booking?.totalPrice || booking?.payment?.amount || 0,
    scheduleId: booking?.scheduleId,
    seatIds: Array.isArray(booking?.seatIds) ? booking.seatIds : [],
    payment: booking?.payment || {},
  };

  useEffect(() => {
    let isMounted = true;

    const fetchDetails = async () => {
      try {
        const [schedulePayload, seatsPayload] = await Promise.all([
          safeBooking.scheduleId ? getScheduleById(safeBooking.scheduleId) : Promise.resolve(null),
          safeBooking.seatIds.length
            ? Promise.all(safeBooking.seatIds.map((seatId) => getSeatById(seatId)))
            : Promise.resolve([]),
        ]);

        if (!isMounted) return;
        setSchedule(unwrapPayload(schedulePayload));
        setSeatDetails((seatsPayload || []).map((seat) => unwrapPayload(seat)).filter(Boolean));
      } catch (error) {
        console.error("Error fetching order details:", error);
      } finally {
        if (isMounted) {
          setLoadingDetails(false);
        }
      }
    };

    fetchDetails();
    return () => {
      isMounted = false;
    };
  }, [safeBooking.scheduleId, safeBooking.seatIds]);

  const routeLabel = getRouteLabel(schedule);
  const bookingStatus = getBookingStatusMeta(safeBooking.status);
  const paymentStatus = getPaymentStatusMeta(
    safeBooking.payment?.status,
    safeBooking.payment?.paymentMethod
  );
  const paymentMethod = getPaymentMethodDetails(
    safeBooking.payment?.paymentMethod || PAYMENT_METHODS.CASH
  );

  const seatNumbers = useMemo(() => {
    if (seatDetails.length > 0) {
      return seatDetails.map((seat) => seat?.seatNumber || seat?.number).filter(Boolean);
    }
    return safeBooking.seatIds.map((seatId) => `#${seatId}`);
  }, [safeBooking.seatIds, seatDetails]);

  const heroImage = schedule?.bus?.images?.[0]?.imageUrl || schedule?.bus?.images?.[0]?.imageName || null;

  return (
    <article className="glass-card overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="relative min-h-[220px] overflow-hidden bg-slate-100">
          {heroImage ? (
            <img
              src={getBusImageUrl(heroImage)}
              alt={schedule?.bus?.companyName || "Xe khách"}
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/images/default-bus.jpg";
              }}
            />
          ) : (
            <div className="flex h-full min-h-[220px] items-center justify-center bg-[linear-gradient(135deg,#fff7ed_0%,#ffedd5_45%,#dcfce7_100%)]">
              <BusFront className="h-14 w-14 text-primary-500" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <p className="text-xs uppercase tracking-[0.26em] text-orange-100">Đơn vé #{safeBooking.bookingId}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              {schedule?.bus?.companyName || "BenXeRe"}
            </h3>
            <p className="mt-1 text-sm text-orange-50/90">
              {schedule?.bus?.busType || "Thông tin xe đang được cập nhật"}
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">{formatDateOnly(safeBooking.bookingDate)}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                {routeLabel.origin} <ArrowRight className="mx-1 inline h-5 w-5 text-primary-500" />{" "}
                {routeLabel.destination}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className={`rounded-full px-3 py-2 text-xs font-semibold ${bookingStatus.className}`}>
                {bookingStatus.label}
              </span>
              <span className={`rounded-full px-3 py-2 text-xs font-semibold ${paymentStatus.className}`}>
                {paymentStatus.label}
              </span>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="soft-card px-4 py-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                <CalendarDays className="h-4 w-4 text-primary-500" />
                Ngày đặt
              </div>
              <p className="mt-3 text-sm font-medium text-slate-700">
                {formatDateTime(safeBooking.bookingDate)}
              </p>
            </div>

            <div className="soft-card px-4 py-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                <Clock3 className="h-4 w-4 text-primary-500" />
                Khởi hành
              </div>
              <p className="mt-3 text-sm font-medium text-slate-700">
                {loadingDetails ? "Đang tải lịch trình..." : formatDateTime(schedule?.departureTime)}
              </p>
            </div>

            <div className="soft-card px-4 py-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                <Ticket className="h-4 w-4 text-primary-500" />
                Ghế đã đặt
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {seatNumbers.length ? (
                  seatNumbers.map((seatNumber) => (
                    <span
                      key={`${safeBooking.bookingId}-${seatNumber}`}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-100"
                    >
                      {seatNumber}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-slate-500">Chưa có thông tin</span>
                )}
              </div>
            </div>

            <div className="soft-card px-4 py-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                <CreditCard className="h-4 w-4 text-primary-500" />
                Tổng thanh toán
              </div>
              <p className="mt-3 text-lg font-semibold text-primary-600">
                {formatCurrency(safeBooking.totalPrice)}
              </p>
              <p className="mt-1 text-sm text-slate-500">{paymentMethod.shortLabel}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button
              size="sm"
              variant="outline"
              icon={expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              onClick={() => setExpanded((current) => !current)}
            >
              {expanded ? "Thu gọn chi tiết" : "Xem chi tiết"}
            </Button>

            {safeBooking.payment?.paymentUrl && safeBooking.payment?.status === "PENDING" ? (
              <Button
                size="sm"
                icon={<ExternalLink className="h-4 w-4" />}
                onClick={() =>
                  window.open(safeBooking.payment.paymentUrl, "_blank", "noopener,noreferrer")
                }
              >
                Tiếp tục thanh toán
              </Button>
            ) : null}
          </div>

          {expanded ? (
            <div className="mt-5 grid gap-4 rounded-[28px] border border-primary-100 bg-primary-50/40 p-5 lg:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Lịch trình chuyến đi
                  </p>
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-primary-600">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{routeLabel.origin}</p>
                        <p className="text-sm text-slate-500">Điểm đi</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-secondary-700">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{routeLabel.destination}</p>
                        <p className="text-sm text-slate-500">Điểm đến</p>
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[22px] bg-white px-4 py-3 ring-1 ring-primary-100">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Khởi hành</p>
                        <p className="mt-2 text-sm font-medium text-slate-700">
                          {formatDateTime(schedule?.departureTime)}
                        </p>
                      </div>
                      <div className="rounded-[22px] bg-white px-4 py-3 ring-1 ring-primary-100">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Dự kiến đến</p>
                        <p className="mt-2 text-sm font-medium text-slate-700">
                          {formatDateTime(schedule?.arrivalTime)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Thanh toán và mã giao dịch
                  </p>
                  <div className="mt-3 space-y-3 rounded-[24px] bg-white p-4 ring-1 ring-primary-100">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-500">Phương thức</span>
                      <span className="text-sm font-semibold text-slate-800">{paymentMethod.label}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-500">Trạng thái</span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${paymentStatus.className}`}>
                        {paymentStatus.label}
                      </span>
                    </div>
                    {safeBooking.payment?.paymentId ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-slate-500">Mã thanh toán</span>
                        <span className="text-sm font-semibold text-slate-800">
                          #{safeBooking.payment.paymentId}
                        </span>
                      </div>
                    ) : null}
                    {safeBooking.payment?.transId ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-slate-500">Mã giao dịch</span>
                        <span className="break-all text-right text-sm font-semibold text-slate-800">
                          {safeBooking.payment.transId}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Tổng quan vé</p>
                  <div className="mt-3 rounded-[24px] bg-white p-4 ring-1 ring-primary-100">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-500">Số ghế</span>
                      <span className="text-sm font-semibold text-slate-800">
                        {seatNumbers.join(", ") || "Chưa cập nhật"}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-500">Tổng tiền</span>
                      <span className="text-base font-semibold text-primary-600">
                        {formatCurrency(safeBooking.totalPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
};

const MyOrders = () => {
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getBookingsByCurrentUser();
      setBookings(Array.isArray(data) ? data.filter((booking) => booking?.bookingId) : []);
    } catch (fetchError) {
      console.error("Error fetching bookings:", fetchError);
      setError("Không thể tải lịch sử đặt vé. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filteredBookings = useMemo(() => {
    const sortedBookings = [...bookings].sort(
      (first, second) =>
        new Date(second.bookingDate || Date.now()).getTime() -
        new Date(first.bookingDate || Date.now()).getTime()
    );

    return sortedBookings.filter((booking) => {
      const status = (booking?.status || "").toUpperCase();
      if (activeTab === "current") return status === "PENDING";
      if (activeTab === "completed") return status === "CONFIRMED" || status === "COMPLETED";
      if (activeTab === "cancelled") return status === "CANCELLED";
      return true;
    });
  }, [activeTab, bookings]);

  const summary = useMemo(() => {
    const pendingCount = bookings.filter(
      (booking) => (booking?.status || "").toUpperCase() === "PENDING"
    ).length;
    const confirmedCount = bookings.filter((booking) =>
      ["CONFIRMED", "COMPLETED"].includes((booking?.status || "").toUpperCase())
    ).length;

    return {
      total: bookings.length,
      pending: pendingCount,
      confirmed: confirmedCount,
    };
  }, [bookings]);

  return (
    <AccountSidebarLayout>
      <div className="space-y-6">
        <section className="glass-card p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="section-kicker">Lịch sử đặt vé</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                Theo dõi vé đã đặt và trạng thái thanh toán
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-500">
                Tất cả vé của bạn sẽ hiển thị tại đây cùng trạng thái xác nhận, cổng thanh toán đã
                chọn và thông tin lịch trình tương ứng.
              </p>
            </div>

            <Button
              size="sm"
              variant="outline"
              icon={<RefreshCw className="h-4 w-4" />}
              onClick={fetchBookings}
            >
              Làm mới danh sách
            </Button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="soft-card px-5 py-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Tổng số đơn</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{summary.total}</p>
            </div>
            <div className="soft-card px-5 py-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Đang giữ chỗ</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-primary-600">{summary.pending}</p>
            </div>
            <div className="soft-card px-5 py-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Đã xác nhận</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-secondary-700">
                {summary.confirmed}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <FilterTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </section>

        {loading ? (
          <div className="glass-card flex min-h-[320px] items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-100 border-t-primary-500" />
          </div>
        ) : error ? (
          <div className="glass-card p-8 text-center">
            <p className="text-sm text-rose-600">{error}</p>
            <div className="mt-4">
              <Button size="sm" onClick={fetchBookings}>
                Thử lại
              </Button>
            </div>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="glass-card px-6 py-10 text-center">
            <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-[24px] bg-primary-50 text-primary-600">
              <Ticket className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">
              Chưa có đơn vé trong mục này
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Bạn có thể quay lại trang tuyến đường để đặt chuyến mới hoặc đổi bộ lọc để xem các đơn
              cũ hơn.
            </p>
            <div className="mt-5">
              <Link to="/routes">
                <Button size="sm">Tìm chuyến xe mới</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredBookings.map((booking) => (
              <OrderCard key={booking.bookingId} booking={booking} />
            ))}
          </div>
        )}
      </div>
    </AccountSidebarLayout>
  );
};

export default MyOrders;
