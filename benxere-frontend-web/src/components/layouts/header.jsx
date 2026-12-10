import { useContext, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  PhoneCall,
  Ticket,
  UserRound,
  X,
} from "lucide-react";
import { AuthStateContext, AuthDispatchContext, logout } from "../../contexts/auth";
import { getDashboardPathForRole } from "../../utils/auth";
import Button from "../core/button";
import Container from "./container";

const baseNavItems = [
  { label: "Trang chủ", to: "/" },
  { label: "Lịch trình", to: "/routes" },
  { label: "Tra cứu vé", to: "/ticket-lookup" },
  { label: "Tin tức", to: "/news" },
  { label: "Liên hệ", to: "/contact" },
  { label: "Về chúng tôi", to: "/about" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const authState = useContext(AuthStateContext);
  const dispatch = useContext(AuthDispatchContext);

  const accountLabel = useMemo(() => {
    const user = authState.user;
    if (!user) {
      return "Tài khoản";
    }

    return user.lastName || user.fullName || user.firstName || user.email || "Tài khoản";
  }, [authState.user]);

  const dashboardPath = useMemo(() => {
    const path = getDashboardPathForRole(authState.user?.role);
    return path === "/" ? null : path;
  }, [authState.user]);

  const navItems = useMemo(() => {
    if (!dashboardPath) {
      return baseNavItems;
    }

    return [...baseNavItems, { label: "Quản lý", to: dashboardPath }];
  }, [dashboardPath]);

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return location.pathname.startsWith(path);
  };

  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    await logout(dispatch);
    closeMenu();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/80 backdrop-blur-xl">
      <div className="hero-pattern orange-grid">
        <Container size="xl" className="hidden items-center justify-between py-3 text-sm text-secondary-700 md:flex">
          <div className="flex items-center gap-3">
            <span className="feature-pill border-primary-200 bg-primary-50 text-primary-700">
              BenXeRe Express Booking
            </span>
            <span className="text-secondary-600">
              Đặt vé nhanh, thanh toán linh hoạt, quản lý hành trình tập trung.
            </span>
          </div>
          <a
            href="tel:19006067"
            className="inline-flex items-center gap-2 font-semibold text-secondary-800 hover:text-primary-700"
          >
            <PhoneCall className="h-4 w-4" />
            1900 6067
          </a>
        </Container>
      </div>

      <Container size="xl" className="py-4">
        <nav className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] bg-white shadow-md ring-1 ring-orange-100">
              <img src="/logo.png" alt="BenXeRe" className="h-10 w-10 object-contain" />
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-extrabold uppercase tracking-[0.18em] text-secondary-900">
                BenXeRe
              </div>
              <div className="text-sm text-secondary-500">
                Nền tảng đặt vé xe liên tỉnh hiện đại
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-orange-100 bg-white/90 p-2 shadow-sm lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={[
                  "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
                  isActive(item.to)
                    ? "bg-primary-500 text-white shadow-sm"
                    : "text-secondary-700 hover:bg-primary-50 hover:text-primary-700",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            {authState.isLoggedIn ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Ticket className="h-4 w-4" />}
                  onClick={() => navigate("/account/orders")}
                >
                  Vé của tôi
                </Button>
                <button
                  type="button"
                  onClick={() => navigate(dashboardPath || "/account/information")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-semibold text-secondary-800 shadow-sm transition-all duration-200 hover:border-primary-300 hover:text-primary-700"
                >
                  <UserRound className="h-4 w-4 text-primary-500" />
                  <span className="max-w-[180px] truncate">{accountLabel}</span>
                  <ChevronDown className="h-4 w-4 text-secondary-400" />
                </button>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Đăng xuất
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>
                  Đăng nhập
                </Button>
                <Button variant="primary" size="sm" onClick={() => navigate("/auth")}>
                  Đăng ký
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-orange-100 bg-white text-secondary-800 shadow-sm transition-colors hover:border-primary-300 hover:text-primary-700 lg:hidden"
            aria-label="Mở menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {isMenuOpen ? (
          <div className="mt-4 rounded-[1.75rem] border border-orange-100 bg-white p-4 shadow-lg lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={[
                    "rounded-2xl px-4 py-3 text-sm font-semibold transition-colors",
                    isActive(item.to)
                      ? "bg-primary-500 text-white"
                      : "bg-orange-50/70 text-secondary-800 hover:bg-primary-50 hover:text-primary-700",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 grid gap-3 border-t border-orange-100 pt-4">
              <a
                href="tel:19006067"
                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary-700"
              >
                <PhoneCall className="h-4 w-4 text-primary-500" />
                1900 6067
              </a>

              {authState.isLoggedIn ? (
                <>
                  <Button
                    variant="outline"
                    block
                    onClick={() => {
                      closeMenu();
                      navigate("/account/orders");
                    }}
                  >
                    Vé của tôi
                  </Button>
                  <Button
                    variant="ghost"
                    block
                    onClick={() => {
                      closeMenu();
                      navigate(dashboardPath || "/account/information");
                    }}
                  >
                    {accountLabel}
                  </Button>
                  <Button variant="primary" block onClick={handleLogout}>
                    Đăng xuất
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    block
                    onClick={() => {
                      closeMenu();
                      navigate("/auth");
                    }}
                  >
                    Đăng nhập
                  </Button>
                  <Button
                    variant="primary"
                    block
                    onClick={() => {
                      closeMenu();
                      navigate("/auth");
                    }}
                  >
                    Tạo tài khoản
                  </Button>
                </>
              )}
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  );
};

export default Header;
