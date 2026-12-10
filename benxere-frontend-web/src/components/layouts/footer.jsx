import { Link } from "react-router-dom";
import { BusFront, CircleHelp, PhoneCall, ShieldCheck, Ticket } from "lucide-react";
import Container from "./container";

const footerColumns = [
  {
    title: "Đặt vé",
    links: [
      { label: "Tìm chuyến xe", to: "/routes" },
      { label: "Hướng dẫn đặt vé", to: "/booking-guide" },
      { label: "Tra cứu vé", to: "/ticket-lookup" },
    ],
  },
  {
    title: "Thông tin",
    links: [
      { label: "Tin tức", to: "/news" },
      { label: "Về chúng tôi", to: "/about" },
      { label: "Liên hệ", to: "/contact" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { label: "Vé của tôi", to: "/account/orders" },
      { label: "FAQ", to: "/faq" },
      { label: "Đăng nhập / Đăng ký", to: "/auth" },
      { label: "Trở thành đối tác", to: "/register-bus" },
    ],
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-orange-100 bg-white/90">
      <Container size="xl" className="py-12">
        <div className="public-section-muted mb-10 px-6 py-6 md:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-white p-3 text-primary-600 shadow-sm">
                <Ticket className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700">
                  Đặt vé linh hoạt
                </div>
                <p className="mt-2 text-sm leading-6 text-secondary-600">
                  Chọn tuyến, giữ chỗ, thanh toán online hoặc tiền mặt trong cùng một luồng xử lý.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-white p-3 text-secondary-700 shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary-800">
                  Vận hành tin cậy
                </div>
                <p className="mt-2 text-sm leading-6 text-secondary-600">
                  Nền tảng đã có sẵn các module booking, QR, thanh toán và lịch sử đơn để mở rộng tiếp.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-white p-3 text-primary-600 shadow-sm">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700">
                  Tổng đài
                </div>
                <p className="mt-2 text-sm leading-6 text-secondary-600">
                  Cần hỗ trợ đặt vé, đổi chuyến hoặc xác nhận thanh toán, gọi ngay 1900 6067.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-orange-50 text-primary-600">
                <BusFront className="h-7 w-7" />
              </div>
              <div>
                <div className="text-lg font-extrabold uppercase tracking-[0.18em] text-secondary-900">
                  BenXeRe
                </div>
                <div className="text-sm text-secondary-500">
                  Đặt vé xe liên tỉnh theo hướng hiện đại, dễ mở rộng và bám sát backend hiện có.
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-secondary-600">
              Sau 4 phase đầu, public site đã có shell mới, booking/account mới và cụm page thông tin
              để người dùng hiểu sản phẩm, tra cứu vé và liên hệ hỗ trợ dễ dàng hơn.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="tel:19006067" className="feature-pill">
                <PhoneCall className="h-4 w-4" />
                1900 6067
              </a>
              <Link to="/ticket-lookup" className="feature-pill">
                <CircleHelp className="h-4 w-4" />
                Tra cứu vé theo email
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-bold uppercase tracking-[0.22em] text-secondary-900">
                  {column.title}
                </h3>
                <div className="mt-4 grid gap-3">
                  {column.links.map((link) => (
                    <Link key={link.to} to={link.to} className="footer-link">
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-orange-100 pt-6 text-sm text-secondary-500 md:flex-row md:items-center md:justify-between">
          <span>Copyright {currentYear} BenXeRe. Public UI Phase 4.</span>
          <span>Xây dựng trên React, Tailwind và backend Spring Boot hiện có.</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
