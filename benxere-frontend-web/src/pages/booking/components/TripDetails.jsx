import { BusFront, CalendarDays, Clock3, MapPin, Ticket } from 'lucide-react';

const formatCurrency = (amount) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount || 0);

const SummaryRow = ({ label, value, valueClassName = '' }) => (
  <div className="flex items-center justify-between gap-4 text-sm">
    <span className="text-slate-500">{label}</span>
    <span className={`text-right font-medium text-slate-800 ${valueClassName}`}>{value}</span>
  </div>
);

const TripDetails = ({ tripInfo, couponInfo }) => {
  const seatCount = tripInfo.seats?.length || 0;

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-[30px] border border-primary-100 bg-white shadow-sm">
        <div className="relative h-52 overflow-hidden">
          {tripInfo.image ? (
            <img
              src={tripInfo.image}
              alt={tripInfo.operator || 'Chuyến đi'}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#fff7ed_0%,#ffedd5_45%,#dcfce7_100%)]">
              <BusFront className="h-16 w-16 text-primary-500" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <p className="text-xs uppercase tracking-[0.28em] text-orange-100">Thông tin chuyến đi</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              {tripInfo.operator || 'BenXeRe'}
            </h3>
            <p className="mt-1 text-sm text-orange-50/90">{tripInfo.departureTime || 'Đang cập nhật giờ khởi hành'}</p>
          </div>
        </div>

        <div className="grid gap-3 p-5">
          <div className="soft-card flex items-start gap-3 px-4 py-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-600">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Điểm đón</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{tripInfo.pickup || 'Chưa cập nhật'}</p>
            </div>
          </div>

          <div className="soft-card flex items-start gap-3 px-4 py-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-secondary-700">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Điểm trả</p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{tripInfo.dropoff || 'Chưa cập nhật'}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="soft-card px-4 py-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                <Clock3 className="h-4 w-4 text-primary-500" />
                Khởi hành
              </div>
              <p className="mt-3 text-sm font-medium text-slate-700">{tripInfo.departureTime || 'Chưa cập nhật'}</p>
            </div>
            <div className="soft-card px-4 py-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                <CalendarDays className="h-4 w-4 text-primary-500" />
                Dự kiến đến
              </div>
              <p className="mt-3 text-sm font-medium text-slate-700">{tripInfo.arrivalTime || 'Chưa cập nhật'}</p>
            </div>
          </div>

          <div className="soft-card px-4 py-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
              <Ticket className="h-4 w-4 text-primary-500" />
              Ghế đã chọn
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {tripInfo.seats?.length ? (
                tripInfo.seats.map((seat) => (
                  <span
                    key={seat.id || seat.number}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-100"
                  >
                    {seat.number}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-500">Chưa có ghế được chọn</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[30px] border border-primary-100 bg-white p-5 shadow-sm">
        <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Tổng thanh toán</p>
        <div className="mt-4 space-y-3">
          <SummaryRow
            label={`Giá vé x ${seatCount}`}
            value={formatCurrency(tripInfo.originalFare)}
          />
          {couponInfo?.code ? (
            <SummaryRow
              label={`Giảm giá (${couponInfo.code})`}
              value={`- ${formatCurrency(Math.abs(couponInfo.discountAmount || 0))}`}
              valueClassName="text-emerald-700"
            />
          ) : null}
          <div className="border-t border-primary-100 pt-3">
            <SummaryRow
              label="Tổng cộng"
              value={formatCurrency(tripInfo.totalFare)}
              valueClassName="text-lg text-primary-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetails;
