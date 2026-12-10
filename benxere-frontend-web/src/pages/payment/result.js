import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
} from 'lucide-react';
import Container from '../../components/layouts/container';
import Button from '../../components/core/button';
import {
  getPaymentMethodDetails,
  PAYMENT_METHODS,
} from '../../services/payment-service';

const gatewayStatusMap = {
  success: {
    icon: CheckCircle2,
    title: 'Thanh toán thành công',
    description:
      'Giao dịch đã được cổng thanh toán phản hồi thành công. Trạng thái chi tiết sẽ tiếp tục được đồng bộ trong mục đơn vé của bạn.',
    panelClassName: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  },
  failed: {
    icon: AlertTriangle,
    title: 'Thanh toán chưa hoàn tất',
    description:
      'Cổng thanh toán trả về kết quả chưa thành công. Bạn có thể mở lại đơn vé để thanh toán tiếp hoặc đặt lại chuyến khác.',
    panelClassName: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  },
  pending: {
    icon: Clock3,
    title: 'Đang xác nhận giao dịch',
    description:
      'Hệ thống đang xử lý phản hồi từ cổng thanh toán. Vui lòng đợi trong giây lát hoặc kiểm tra lại lịch sử đơn vé.',
    panelClassName: 'bg-orange-50 text-orange-700 ring-1 ring-orange-200',
  },
};

const detectPaymentMethod = (searchParams) => {
  if (searchParams.get('apptransid')) return PAYMENT_METHODS.ZALOPAY;
  if (searchParams.get('orderId')) return PAYMENT_METHODS.MOMO;
  if (searchParams.get('vnp_ResponseCode')) return PAYMENT_METHODS.VNPAY;
  return localStorage.getItem('lastPaymentMethod') || null;
};

const detectPaymentOutcome = (method, searchParams) => {
  if (method === PAYMENT_METHODS.ZALOPAY) {
    return searchParams.get('status') === '1' ? 'success' : 'failed';
  }

  if (method === PAYMENT_METHODS.MOMO) {
    return searchParams.get('resultCode') === '0' ? 'success' : 'failed';
  }

  if (method === PAYMENT_METHODS.VNPAY) {
    return searchParams.get('vnp_ResponseCode') === '00' ? 'success' : 'failed';
  }

  return 'pending';
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(Number(amount || 0));

const PaymentResult = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('pending');

  const cachedBooking = useMemo(() => {
    const rawValue = localStorage.getItem('lastBookingData');
    return rawValue ? JSON.parse(rawValue) : null;
  }, []);

  const paymentMethod = useMemo(() => detectPaymentMethod(searchParams), [searchParams]);
  const paymentDetails = useMemo(() => getPaymentMethodDetails(paymentMethod), [paymentMethod]);

  useEffect(() => {
    setStatus(detectPaymentOutcome(paymentMethod, searchParams));
  }, [paymentMethod, searchParams]);

  useEffect(() => {
    if (status !== 'success') return undefined;

    const timeoutId = window.setTimeout(() => {
      navigate('/account/orders');
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [navigate, status]);

  const statusMeta = gatewayStatusMap[status] || gatewayStatusMap.pending;
  const StatusIcon = statusMeta.icon;

  return (
    <div className="pb-12 pt-10">
      <Container size="lg">
        <section className="glass-card overflow-hidden">
          <div className="orange-grid px-6 py-8 text-white sm:px-8">
            <p className="text-sm uppercase tracking-[0.28em] text-orange-100">Kết quả thanh toán</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Phản hồi từ cổng thanh toán
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-orange-50/90">
              Màn này chỉ hiển thị các cổng backend hiện đang hỗ trợ: ZaloPay, MoMo và VNPay.
            </p>
          </div>

          <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
            <section className="rounded-[30px] border border-primary-100 bg-white p-6 shadow-sm">
              <div className={`rounded-[28px] px-5 py-5 ${statusMeta.panelClassName}`}>
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-[22px] bg-white/70">
                    <StatusIcon className="h-7 w-7" />
                  </span>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">{statusMeta.title}</h2>
                    <p className="mt-2 text-sm leading-6">{statusMeta.description}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="soft-card px-4 py-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                    <CreditCard className="h-4 w-4 text-primary-500" />
                    Cổng thanh toán
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">{paymentDetails.label}</p>
                </div>

                <div className="soft-card px-4 py-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-400">
                    <ArrowRight className="h-4 w-4 text-primary-500" />
                    Kết quả phản hồi
                  </div>
                  <p className="mt-3 text-lg font-semibold text-slate-900">{statusMeta.title}</p>
                </div>

                <div className="soft-card px-4 py-4 sm:col-span-2">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Lưu ý</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>Đơn vé của bạn vẫn là nơi chính xác nhất để xem trạng thái thanh toán cuối cùng.</li>
                    <li>Nếu giao dịch chưa hoàn tất, hãy mở lại đơn vé để tiếp tục thanh toán bằng đúng cổng đã chọn.</li>
                    <li>Nếu cần hỗ trợ, hãy liên hệ tổng đài và cung cấp mã đơn vé hoặc mã giao dịch hiển thị trong lịch sử đơn.</li>
                  </ul>
                </div>
              </div>
            </section>

            <aside className="rounded-[30px] border border-primary-100 bg-primary-50/40 p-6 shadow-sm">
              <p className="section-kicker">Thông tin gần nhất</p>
              <div className="mt-5 space-y-4 rounded-[24px] bg-white p-5 ring-1 ring-primary-100">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-500">Mã đơn vé</span>
                  <span className="font-semibold text-slate-800">
                    #{cachedBooking?.bookingId || localStorage.getItem('lastBookingId') || 'Chưa lưu'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-slate-500">Tổng tiền</span>
                  <span className="font-semibold text-primary-600">
                    {formatCurrency(cachedBooking?.totalAmount)}
                  </span>
                </div>
                {cachedBooking?.seats?.length ? (
                  <div className="flex items-start justify-between gap-3 text-sm">
                    <span className="text-slate-500">Ghế</span>
                    <span className="max-w-[220px] text-right font-semibold text-slate-800">
                      {cachedBooking.seats.join(', ')}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <Link to="/account/orders">
                  <Button block size="lg">
                    Mở đơn vé của tôi
                  </Button>
                </Link>
                <Link to="/routes">
                  <Button block size="lg" variant="outline">
                    Tìm chuyến xe khác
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

export default PaymentResult;
