import { useContext, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CircleDollarSign,
  CreditCard,
  ShieldCheck,
  Ticket,
  WalletCards,
} from 'lucide-react';
import { AuthStateContext } from '../../contexts/auth';
import Container from '../../components/layouts/container';
import Button from '../../components/core/button';
import { createBooking } from '../../services/booking-service';
import {
  BOOKING_PAYMENT_METHODS,
  getPaymentMethodDetails,
  PAYMENT_METHODS,
} from '../../services/payment-service';
import { getMyInfo } from '../../services/user-service';
import TripDetails from './components/TripDetails';
import { getBusImageUrl } from '../../constants/common';

const iconMap = {
  CASH: WalletCards,
  ZALOPAY: CreditCard,
  MOMO: CircleDollarSign,
  VNPAY: Ticket,
};

const BookingConfirm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;
  const { isLoggedIn } = useContext(AuthStateContext);

  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS.CASH);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [customerInfo, setCustomerInfo] = useState(null);

  const selectedSeats = useMemo(() => state?.selectedSeats || [], [state]);
  const coupon = useMemo(() => state?.coupon || null, [state]);
  const totalFare = useMemo(() => state?.totalFare || 0, [state]);

  const schedule = useMemo(() => {
    if (!state?.schedule) return {};

    return {
      ...state.schedule,
      departureTime: state.schedule.departureTime,
      arrivalTime: state.schedule.arrivalTime,
    };
  }, [state]);

  const originalFare = useMemo(
    () => (schedule.fare || 0) * selectedSeats.length,
    [schedule.fare, selectedSeats.length]
  );

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/auth', { state: { from: location.pathname } });
      return;
    }

    if (!schedule.id || selectedSeats.length === 0) {
      navigate('/');
    }
  }, [isLoggedIn, location.pathname, navigate, schedule.id, selectedSeats.length]);

  useEffect(() => {
    const fetchCustomerInfo = async () => {
      try {
        const result = await getMyInfo();
        setCustomerInfo(result);
      } catch (fetchError) {
        console.error('Error fetching customer info:', fetchError);
      }
    };

    if (isLoggedIn) {
      fetchCustomerInfo();
    }
  }, [isLoggedIn]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const bookingData = {
        scheduleId: schedule.id,
        seatIds: selectedSeats.map((seat) => seat.id),
        pickUpLocationId: schedule.pickUpLocationId,
        dropOffLocationId: schedule.dropOffLocationId,
        status: 'PENDING',
        paymentMethod,
        returnUrl: `${window.location.origin}/payment-result`,
      };

      if (coupon?.code) {
        bookingData.couponCode = coupon.code;
      }

      const { booking, payment } = await createBooking(bookingData);

      const snapshot = {
        bookingId: booking?.bookingId,
        totalAmount: payment?.amount || totalFare,
        paymentMethod,
        routeName: `${tripInfo.pickup} - ${tripInfo.dropoff}`,
        seats: selectedSeats.map((seat) => seat.number),
      };

      localStorage.setItem('lastBookingData', JSON.stringify(snapshot));
      localStorage.setItem('lastBookingId', String(booking?.bookingId || ''));
      localStorage.setItem('lastPaymentId', String(payment?.paymentId || ''));
      localStorage.setItem('lastPaymentMethod', paymentMethod);

      if (paymentMethod === PAYMENT_METHODS.CASH) {
        navigate('/booking-result', {
          state: {
            success: true,
            bookingId: booking.bookingId,
            bookingData: snapshot,
            message: 'Đặt vé thành công. Bạn sẽ thanh toán trực tiếp khi lên xe.',
          },
        });
        return;
      }

      if (payment?.paymentUrl) {
        window.location.href = payment.paymentUrl;
        return;
      }

      throw new Error('Không nhận được đường dẫn thanh toán. Vui lòng thử lại.');
    } catch (submitError) {
      console.error('Booking error:', submitError);
      setError(submitError.message || 'Đã xảy ra lỗi khi đặt vé. Vui lòng thử lại sau.');
    } finally {
      setIsLoading(false);
    }
  };

  const tripInfo = useMemo(() => {
    const busCompanyName =
      schedule.bus?.companyName || schedule.companyName || 'Nhà xe đang cập nhật';

    const formatTime = (timeStr) => {
      if (!timeStr) return 'Chưa xác định';

      const time = new Date(timeStr);
      if (Number.isNaN(time.getTime())) return 'Chưa xác định';

      return `${time.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      })} ${time.toLocaleDateString('vi-VN')}`;
    };

    return {
      operator: busCompanyName,
      pickup: schedule.pickUpLocation?.name || 'Chưa có điểm đón',
      dropoff: schedule.dropOffLocation?.name || 'Chưa có điểm trả',
      departureTime: formatTime(schedule.departureTime || null),
      arrivalTime: formatTime(schedule.arrivalTime || null),
      image:
        schedule.route?.bus?.images && schedule.route.bus.images.length > 0
          ? schedule.route.bus.images[0].imageUrl ||
            getBusImageUrl(schedule.route.bus.images[0].imageName)
          : '/images/default-bus.jpg',
      seats: selectedSeats,
      originalFare,
      totalFare,
    };
  }, [originalFare, schedule, selectedSeats, totalFare]);

  const couponInfo = useMemo(
    () =>
      coupon
        ? {
            code: coupon.code,
            discountAmount: Math.abs(originalFare - totalFare),
          }
        : null,
    [coupon, originalFare, totalFare]
  );

  return (
    <div className="relative overflow-hidden pb-12 pt-10">
      <Container size="xl">
        <section className="glass-card overflow-hidden">
          <div className="orange-grid px-6 py-7 text-white sm:px-8">
            <p className="text-sm uppercase tracking-[0.28em] text-orange-100">Bước cuối cùng</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Xác nhận chỗ ngồi và thanh toán
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-orange-50/90">
                  Kiểm tra lại ghế đã chọn, thông tin hành khách và chọn đúng phương thức thanh toán mà backend hiện đang hỗ trợ.
                </p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                icon={<ArrowLeft className="h-4 w-4" />}
                onClick={() => navigate(-1)}
                className="border border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white"
              >
                Quay lại chọn ghế
              </Button>
            </div>
          </div>

          <div className="grid gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:p-8">
            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <section className="rounded-[30px] border border-primary-100 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="section-kicker">Thông tin hành khách</p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                        Xác nhận người nhận vé
                      </h2>
                    </div>
                    <span className="feature-pill">
                      <ShieldCheck className="h-4 w-4 text-secondary-700" />
                      Hệ thống sẽ dùng hồ sơ tài khoản hiện tại
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="soft-card px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Họ và tên</p>
                      <p className="mt-3 text-sm font-semibold text-slate-800">
                        {customerInfo
                          ? `${customerInfo.firstName || ''} ${customerInfo.lastName || ''}`.trim() || 'Chưa cập nhật'
                          : 'Đang tải thông tin'}
                      </p>
                    </div>
                    <div className="soft-card px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email nhận vé</p>
                      <p className="mt-3 text-sm font-semibold text-slate-800">
                        {customerInfo?.email || 'Chưa cập nhật'}
                      </p>
                    </div>
                    <div className="soft-card px-4 py-4 md:col-span-2">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Số điện thoại</p>
                      <p className="mt-3 text-sm font-semibold text-slate-800">
                        {customerInfo?.phoneNumber || 'Chưa cập nhật'}
                      </p>
                    </div>
                  </div>
                </section>

                <section className="rounded-[30px] border border-primary-100 bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="section-kicker">Thanh toán</p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                        Chọn phương thức phù hợp
                      </h2>
                      <p className="mt-2 text-sm text-slate-500">
                        UI hiện chỉ hiển thị các phương thức backend đang hỗ trợ: tiền mặt, ZaloPay, MoMo và VNPay.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4">
                    {BOOKING_PAYMENT_METHODS.map((method) => {
                      const details = getPaymentMethodDetails(method);
                      const Icon = iconMap[method] || CreditCard;
                      const isActive = paymentMethod === method;

                      return (
                        <label
                          key={method}
                          className={`flex cursor-pointer items-center gap-4 rounded-[28px] border px-4 py-4 transition ${
                            isActive
                              ? 'border-primary-300 bg-primary-50 shadow-sm'
                              : 'border-primary-100 bg-white hover:bg-primary-50/40'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method}
                            checked={isActive}
                            onChange={() => setPaymentMethod(method)}
                            className="h-4 w-4 accent-orange-500"
                          />

                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-[22px] bg-white text-primary-600 ring-1 ring-primary-100">
                            {details.logo ? (
                              <img
                                src={details.logo}
                                alt={details.label}
                                className="h-8 w-8 object-contain"
                              />
                            ) : (
                              <Icon className="h-5 w-5" />
                            )}
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block text-base font-semibold text-slate-900">
                              {details.label}
                            </span>
                            <span className="mt-1 block text-sm text-slate-500">
                              {details.description}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </section>

                <section className="rounded-[30px] border border-primary-100 bg-primary-50/40 p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-600">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Lưu ý trước khi xác nhận</p>
                      <ul className="mt-2 space-y-2 text-sm text-slate-600">
                        <li>Với thanh toán trực tuyến, bạn sẽ được chuyển sang cổng thanh toán tương ứng.</li>
                        <li>Với tiền mặt, hệ thống sẽ giữ trạng thái thanh toán khi lên xe nhưng vẫn tạo đơn vé thành công.</li>
                        <li>Thông tin vé và mã giao dịch sẽ hiển thị lại trong mục “Đơn vé của tôi”.</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {error ? (
                  <div className="rounded-[24px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {error}
                  </div>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                  <Button type="button" size="lg" variant="outline" onClick={() => navigate(-1)}>
                    Quay lại
                  </Button>
                  <Button type="submit" size="lg" loading={isLoading}>
                    Xác nhận và tiếp tục
                  </Button>
                </div>
              </form>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <TripDetails tripInfo={tripInfo} couponInfo={couponInfo} />
            </aside>
          </div>
        </section>
      </Container>
    </div>
  );
};

export default BookingConfirm;
