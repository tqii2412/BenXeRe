import { useContext, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Ticket,
  UserRound,
  X,
} from "lucide-react";
import Container from "./container";
import Button from "../core/button";
import { AuthDispatchContext, AuthStateContext, logout } from "../../contexts/auth";

const navItems = [
  {
    path: "/account/information",
    label: "Thông tin cá nhân",
    description: "Cập nhật hồ sơ và email nhận vé",
    icon: UserRound,
  },
  {
    path: "/account/orders",
    label: "Đơn vé của tôi",
    description: "Theo dõi trạng thái thanh toán và lịch trình",
    icon: Ticket,
  },
  {
    path: "/account/reviews",
    label: "Đánh giá chuyến đi",
    description: "Chia sẻ trải nghiệm sau mỗi hành trình",
    icon: MessageSquareText,
  },
];

const AccountSidebarLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const authState = useContext(AuthStateContext);
  const authDispatch = useContext(AuthDispatchContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const currentItem = useMemo(
    () => navItems.find((item) => item.path === location.pathname) || navItems[0],
    [location.pathname]
  );

  const displayName = useMemo(() => {
    if (!authState?.user) return "Tài khoản khách hàng";
    return authState.user.fullName || authState.user.email || "Tài khoản khách hàng";
  }, [authState?.user]);

  const handleLogout = async () => {
    await logout(authDispatch);
    navigate("/auth");
  };

  const closeMenu = () => setIsMenuOpen(false);

  const renderNavItems = () =>
    navItems.map((item) => {
      const Icon = item.icon;
      const isActive = location.pathname === item.path;

      return (
        <Link
          key={item.path}
          to={item.path}
          onClick={closeMenu}
          className={`group flex items-start gap-3 rounded-[28px] px-4 py-4 transition ${
            isActive
              ? "bg-primary-500 text-white shadow-lg shadow-primary-200"
              : "bg-white text-slate-700 ring-1 ring-primary-100 hover:bg-primary-50"
          }`}
        >
          <span
            className={`mt-0.5 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
              isActive ? "bg-white/20" : "bg-primary-50 text-primary-600"
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold tracking-tight">{item.label}</span>
            <span className={`mt-1 block text-sm ${isActive ? "text-orange-50/90" : "text-slate-500"}`}>
              {item.description}
            </span>
          </span>
        </Link>
      );
    });

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,#fff7ed_0%,#fff_55%,#f8fafc_100%)]">
      <Container className="py-8 lg:py-10" size="xl">
        <div className="mb-6 flex items-center justify-between gap-4 rounded-[36px] border border-primary-100 bg-white/95 px-5 py-5 shadow-[0_25px_70px_rgba(249,115,22,0.12)] backdrop-blur">
          <div className="min-w-0">
            <p className="section-kicker">Khu vực tài khoản</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              {currentItem.label}
            </h1>
            <p className="mt-1 text-sm text-slate-500">{currentItem.description}</p>
          </div>
          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary-200 text-primary-600 lg:hidden"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? "Đóng menu tài khoản" : "Mở menu tài khoản"}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className={`${isMenuOpen ? "block" : "hidden"} relative z-20 lg:block`}>
            <div className="sticky top-24 space-y-4 rounded-[36px] border border-primary-100 bg-white/95 p-5 shadow-[0_25px_60px_rgba(15,23,42,0.08)] backdrop-blur">
              <div className="overflow-hidden rounded-[30px] bg-[linear-gradient(135deg,#f97316_0%,#ea580c_45%,#166534_100%)] p-5 text-white">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                    <LayoutDashboard className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm uppercase tracking-[0.24em] text-orange-100">BenXeRe</p>
                    <p className="truncate text-lg font-semibold">{displayName}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-orange-50/90">
                  Quản lý vé đã đặt, hồ sơ cá nhân và các thao tác sau thanh toán tại một nơi.
                </p>
              </div>

              <nav className="space-y-3">{renderNavItems()}</nav>

              <Button
                block
                size="lg"
                variant="outline"
                icon={<LogOut className="h-4 w-4" />}
                onClick={handleLogout}
              >
                Đăng xuất
              </Button>
            </div>
          </aside>

          <main className="min-w-0">{children}</main>
        </div>
      </Container>

      {isMenuOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-10 bg-slate-950/35 lg:hidden"
          onClick={closeMenu}
          aria-label="Đóng menu tài khoản"
        />
      ) : null}
    </div>
  );
};

export default AccountSidebarLayout;
