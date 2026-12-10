import { ArrowRight, CreditCard, ListChecks, Search, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import PublicPageShell from "../../components/layouts/public-page-shell";
import { bookingGuideSteps } from "../../constants/public-content";
import usePublicContent from "../../hooks/use-public-content";
import { BOOKING_PAYMENT_METHODS, getPaymentMethodDetails } from "../../services/payment-service";

const iconMap = [Search, ListChecks, Ticket, CreditCard, ArrowRight];

const BookingGuidePage = () => {
  const content = usePublicContent();
  const steps = content.bookingGuideSteps || bookingGuideSteps;

  return (
    <PublicPageShell
      eyebrow="Hướng dẫn đặt vé"
      title="Hướng dẫn từng bước để đặt vé nhanh và theo dõi chuyến đi dễ hơn"
      description="Trang này tóm tắt cách tìm chuyến, chọn ghế, thanh toán và xem lại thông tin vé sau khi đặt thành công."
      actions={[
        { label: "Bắt đầu tìm chuyến", to: "/routes" },
        { label: "Tra cứu vé", to: "/ticket-lookup", variant: "outline" },
      ]}
    >
      <section className="public-section px-6 py-8 md:px-8">
        <span className="section-kicker">5 bước chính</span>
        <div className="mt-6 grid gap-4">
          {steps.map((step, index) => {
            const Icon = iconMap[index] || Ticket;
            return (
              <article key={step.title} className="soft-card flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-500">Bước {index + 1}</div>
                  <h2 className="mt-1 text-lg font-extrabold text-secondary-900">{step.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-secondary-600">{step.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="public-section-muted px-6 py-8 md:px-8">
          <span className="section-kicker">Phương thức thanh toán đang mở</span>
          <div className="mt-6 grid gap-4">
            {BOOKING_PAYMENT_METHODS.map((method) => {
              const detail = getPaymentMethodDetails(method);
              return (
                <article key={method} className="rounded-[1.5rem] border border-white/70 bg-white/90 p-5 shadow-sm">
                  <h3 className="text-lg font-extrabold text-secondary-900">{detail.label}</h3>
                  <p className="mt-3 text-sm leading-7 text-secondary-600">{detail.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="public-section px-6 py-8 md:px-8">
          <span className="section-kicker">Lưu ý khi đặt vé</span>
          <div className="mt-6 space-y-4 text-sm leading-7 text-secondary-600">
            <div className="soft-card">
              Hệ thống sẽ giữ chỗ trong một khoảng thời gian có hạn đối với các đơn thanh toán online. Nếu quá hạn, bạn cần tạo phiên đặt mới.
            </div>
            <div className="soft-card">
              Nếu đã đăng nhập, hãy đặt vé trong tài khoản của bạn để đơn hàng được đồng bộ sang khu vực Vé của tôi và lịch sử thanh toán.
            </div>
            <div className="soft-card">
              Trong trường hợp cần đối soát thanh toán, hãy lưu lại thông tin giao dịch và liên hệ qua hotline hoặc email hỗ trợ.
            </div>
          </div>

          <div className="mt-6">
            <Link to="/faq" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800">
              Xem thêm câu hỏi thường gặp <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default BookingGuidePage;
