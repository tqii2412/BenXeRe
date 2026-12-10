import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarDays, CheckCircle2, CreditCard, Ticket } from 'lucide-react';
import Container from '../components/layouts/container';
import Button from '../components/core/button';
import { getPaymentMethodDetails, PAYMENT_METHODS } from '../services/payment-service';

const formatCurrency = (amount) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const BookingResultPage = () => {
  const location = useLocation();
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    const cachedBooking = localStorage.getItem('lastBookingData');
    const parsedCache = cachedBooking ? JSON.parse(cachedBooking) : null;
    setBookingData(location.state?.bookingData || parsedCache);
  }, [location.state]);

  const successMessage =
    location.state?.message || 'Đặt vé thành công. Vé của bạn đã được tạo và có thể tra cứu lại trong khu vực tài khoản.';

  const paymentDetails = useMemo(() => {
    const method = bookingData?.paymentMethod || PAYMENT_METHODS.CASH;
    return getPaymentMethodDetails(method);
  }, [bookingData?.paymentMethod]);

  return (
    <div className="pb-12 pt-10">
      <Container size="lg">
        <section className="glass-card overflow-hidden">
          <div className="orange-grid px-6 py-8 text-white sm:px-8">
            <p className="text-sm uppercase tracking-[0.28em] text-orange-100">Kết quả đặt vé</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Hoàn tất yêu cầu đặt vé
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-orange-50/90">{successMessage}</p>
          </div>

          <div className="grid gap-6 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
            <section className="rounded-[30px] border border-primary-100 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-[24px] bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                    Vé của bạn đã được ghi nhận
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Nếu bạn chọn thanh toán tiền mặt, vui lòng đến điểm đón đúng giờ. Nếu bạn thanh toán online, trạng thái cuối cùng sẽ được cập nhật trong lịch sử đơn.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="soft-card px-4 py-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                    <Ticket className="h-4 w-4 text-primary-500" />
                    Mã đơn vé
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">
                    #{location.state?.bookingId || bookingData?.bookingId || 'Đang cập nhật'}
                  </p>
                </div>

                <div className="soft-card px-4 py-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                    <CreditCard className="h-4 w-4 text-primary-500" />
                    Phương thức thanh toán
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">{paymentDetails.label}</p>
                </div>

                <div className="soft-card px-4 py-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                    <CalendarDays className="h-4 w-4 text-primary-500" />
                    Gợi ý bước tiếp theo
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>Kiểm tra lại email hoặc số điện thoại để chắc chắn bạn nhận được thông tin vé.</li>
                    <li>Mở “Đơn vé của tôi” để xem trạng thái xác nhận, mã thanh toán và thông tin chuyến đi.</li>
                    <li>Đến điểm đón trước giờ khởi hành nếu bạn chọn thanh toán tiền mặt.</li>
                  </ul>
                </div>
              </div>
            </section>

            <aside className="rounded-[30px] border border-primary-100 bg-primary-50/40 p-6 shadow-sm">
              <p className="section-kicker">Tóm tắt giao dịch</p>
              <div className="mt-5 space-y-4 rounded-[24px] bg-white p-5 ring-1 ring-primary-100">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-500">Tổng tiền</span>
                  <span className="font-semibold text-primary-600">
                    {formatCurrency(bookingData?.totalAmount)}
                  </span>
                </div>
                {bookingData?.routeName ? (
                  <div className="flex items-start justify-between gap-4 text-sm">
                    <span className="text-slate-500">Chặng xe</span>
                    <span className="max-w-[220px] text-right font-medium text-slate-800">
                      {bookingData.routeName}
                    </span>
                  </div>
                ) : null}
                {bookingData?.seats?.length ? (
                  <div className="flex items-start justify-between gap-4 text-sm">
                    <span className="text-slate-500">Ghế đã chọn</span>
                    <span className="max-w-[220px] text-right font-medium text-slate-800">
                      {bookingData.seats.join(', ')}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <Link to="/account/orders">
                  <Button block size="lg">
                    Xem đơn vé của tôi
                  </Button>
                </Link>
                <Link to="/routes">
                  <Button block size="lg" variant="outline">
                    Tìm thêm chuyến xe
                  </Button>
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </Container>
    </div>
  );
};

export default BookingResultPage;
