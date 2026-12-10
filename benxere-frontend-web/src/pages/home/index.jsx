import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgePercent,
  BusFront,
  Clock3,
  CreditCard,
  Headphones,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
} from "lucide-react";
import HeroLayout from "../../components/layouts/hero-layout";
import Button from "../../components/core/button";
import { loadLocations } from "../../utils/load-location";
import { validationSchema } from "./components/homeConstants";

const promotionalCards = [
  {
    title: "Ưu đãi theo tuyến",
    copy: "Cập nhật nhanh các tuyến đang có mức giá tốt và khung giờ được nhiều hành khách lựa chọn.",
    image: "/bxs-dalat.webp",
  },
  {
    title: "Đặt vé thuận tiện",
    copy: "Tìm chuyến, chọn ghế và thanh toán trong một luồng thao tác liền mạch trên cả desktop và mobile.",
    image: "/bxs-daklak.webp",
  },
  {
    title: "Hỗ trợ hành trình rõ ràng",
    copy: "Tra cứu vé, xem lịch sử đặt chỗ và nhận hỗ trợ nhanh khi cần thay đổi hoặc kiểm tra thông tin chuyến đi.",
    image: "/bxr-songhan.webp",
  },
];

const popularRoutes = [
  {
    title: "TP. Hồ Chí Minh - Đà Lạt",
    subtitle: "Xe đêm, nhiều khung giờ, phù hợp khách du lịch",
    image: "/bxs-dalat.webp",
    price: "Từ 200.000đ",
  },
  {
    title: "TP. Hồ Chí Minh - Đắk Lắk",
    subtitle: "Tuyến dài được tìm kiếm nhiều, có nhu cầu đặt sớm",
    image: "/bxs-daklak2.webp",
    price: "Từ 259.000đ",
  },
  {
    title: "Hà Nội - Hải Phòng",
    subtitle: "Tuyến ngắn, tần suất dễ bố trí search và filter nhanh",
    image: "/bxs-hnoi.webp",
    price: "Từ 100.000đ",
  },
];

const serviceHighlights = [
  {
    icon: ShieldCheck,
    title: "Đặt vé rõ ràng",
    copy: "Thông tin điểm đón, điểm trả và giá vé được đưa lên vị trí dễ quét.",
  },
  {
    icon: CreditCard,
    title: "Thanh toán đa kênh",
    copy: "Tiền mặt, ZaloPay, MoMo và VNPay được hỗ trợ trực tiếp trong quá trình đặt vé.",
  },
  {
    icon: Ticket,
    title: "Quản lý đơn đặt",
    copy: "Người dùng có thể xem lịch sử giao dịch và chi tiết vé trong khu vực tài khoản.",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ dễ tiếp cận",
    copy: "Các trang FAQ, tra cứu vé, liên hệ và hướng dẫn đặt vé luôn sẵn sàng để bạn tra cứu nhanh khi cần.",
  },
];

const trustStats = [
  { value: "24/7", label: "Tiếp nhận hỗ trợ đặt vé và hành trình mỗi ngày" },
  { value: "4 phương thức", label: "Thanh toán thuận tiện ngay trong lúc đặt vé" },
  { value: "Tra cứu nhanh", label: "Xem lại vé bằng tài khoản hoặc mã tham chiếu" },
];

const operationalHighlights = [
  {
    icon: Clock3,
    title: "Tìm tuyến nhanh hơn",
    copy: "Các thao tác quan trọng như điểm đi, điểm đến, ngày đi và số ghế được đưa lên vị trí dễ nhìn ngay đầu trang.",
  },
  {
    icon: MapPinned,
    title: "Thông tin hành trình rõ hơn",
    copy: "Giờ xuất bến, điểm đón trả, giá vé và tình trạng ghế được ưu tiên hiển thị theo đúng nhu cầu ra quyết định của hành khách.",
  },
  {
    icon: Sparkles,
    title: "Trải nghiệm đồng nhất hơn",
    copy: "Từ trang chủ đến các bước đặt vé, mọi thành phần đều được trình bày thống nhất để bạn thao tác tự nhiên hơn.",
  },
];

const HomePage = () => {
  const navigate = useNavigate();
  const locations = useMemo(() => loadLocations(), []);

  const handleSearch = ({ from, to, date, returnDate, service }) => {
    navigate({
      pathname: "/routes",
      search: `?originCode=${from}&destinationCode=${to}&date=${date}&returnDate=${returnDate}&service=${service}`,
    });
  };

  return (
    <HeroLayout locations={locations} validationSchema={validationSchema} handleSearch={handleSearch}>
      <section className="grid gap-6 lg:grid-cols-3">
        {promotionalCards.map((card) => (
          <article key={card.title} className="public-section group">
            <div className="relative h-52 overflow-hidden">
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/70 via-secondary-900/10 to-transparent" />
              <div className="absolute left-5 top-5">
                <span className="feature-pill bg-white/90">Dành cho hành khách</span>
              </div>
            </div>
            <div className="space-y-3 p-6">
              <h2 className="text-xl font-extrabold text-secondary-900">{card.title}</h2>
              <p className="text-sm leading-7 text-secondary-600">{card.copy}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="public-section px-6 py-10 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-kicker">Vì sao nên đặt vé tại đây</span>
            <h2 className="section-heading mt-4">
              Đặt vé xe liên tỉnh với thông tin rõ ràng, thao tác gọn và hỗ trợ kịp thời.
            </h2>
            <p className="section-copy mt-4">
              Trang chủ được sắp xếp để bạn nhanh chóng tìm tuyến phù hợp, nắm được thông tin quan trọng
              và đi tiếp vào quy trình đặt vé mà không phải mất thời gian dò tìm từng bước.
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate("/routes")}>
            Xem trang lịch trình
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {trustStats.map((item) => (
            <div key={item.label} className="soft-card">
              <div className="text-lg font-extrabold text-primary-700">{item.value}</div>
              <div className="mt-2 text-sm leading-6 text-secondary-600">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="public-section px-6 py-8 md:px-8">
          <span className="section-kicker">Tuyến phổ biến</span>
          <div className="mt-5 space-y-4">
            {popularRoutes.map((route) => (
              <article
                key={route.title}
                className="rounded-[1.5rem] border border-orange-100 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <img
                    src={route.image}
                    alt={route.title}
                    className="h-28 w-full rounded-[1.25rem] object-cover sm:w-44"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-extrabold text-secondary-900">{route.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-secondary-600">{route.subtitle}</p>
                      </div>
                      <div className="rounded-full bg-secondary-50 px-3 py-1 text-sm font-bold text-secondary-800">
                        {route.price}
                      </div>
                    </div>
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => navigate("/routes")}
                        className="text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800"
                      >
                        Tìm chuyến này
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="public-section-muted px-6 py-8 md:px-8">
          <span className="section-kicker">Service highlights</span>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {serviceHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-[1.5rem] border border-white/70 bg-white/90 p-5 shadow-sm"
                >
                  <div className="inline-flex rounded-2xl bg-primary-50 p-3 text-primary-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-secondary-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-secondary-600">{item.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="public-section px-6 py-10 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="section-kicker">Trải nghiệm đặt vé</span>
            <h2 className="section-heading mt-4">
              Từ tìm chuyến đến thanh toán, mọi bước đều được ưu tiên để hành khách theo dõi dễ hơn.
            </h2>
            <p className="section-copy mt-4">
              Thứ tự thông tin được thiết kế theo nhịp thao tác thật: xem tuyến, so sánh giờ đi, chọn ghế,
              xác nhận thông tin và hoàn tất thanh toán trong một luồng rõ ràng.
            </p>
          </div>

          <div className="grid gap-4">
            {operationalHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="soft-card flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary-50 text-secondary-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-secondary-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-secondary-600">{item.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="public-section px-6 py-10 md:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="section-kicker">Bắt đầu hành trình</span>
            <h2 className="section-heading mt-4">
              Chọn tuyến phù hợp, hoàn tất đặt vé và theo dõi thông tin chuyến đi ngay trên website.
            </h2>
            <p className="section-copy mt-4">
              Bạn có thể bắt đầu tìm chuyến ngay bây giờ, hoặc truy cập khu vực tài khoản để xem lại
              các vé đã đặt và lịch sử giao dịch gần nhất.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate("/routes")} icon={<BusFront className="h-4 w-4" />}>
              Thử tìm chuyến
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/account/orders")}
              icon={<Star className="h-4 w-4" />}
            >
              Xem đơn đã đặt
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate("/register-bus")}
              icon={<BadgePercent className="h-4 w-4" />}
            >
              Dành cho nhà xe
            </Button>
          </div>
        </div>
      </section>
    </HeroLayout>
  );
};

export default HomePage;
