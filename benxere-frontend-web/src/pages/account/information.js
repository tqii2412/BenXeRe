import { useEffect, useMemo, useState } from "react";
import { Mail, Phone, ShieldCheck, UserRound } from "lucide-react";
import AccountSidebarLayout from "../../components/layouts/account-sidebar-layout";
import Button from "../../components/core/button";
import { getMyInfo, updateMyInfo } from "../../services/user-service";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
};

const fieldClassName =
  "mt-2 w-full rounded-[22px] border border-primary-100 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-primary-400 focus:ring-4 focus:ring-primary-100";

const Information = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const userData = await getMyInfo();
        setForm({
          firstName: userData.firstName || "",
          lastName: userData.lastName || "",
          email: userData.email || "",
          phoneNumber: userData.phoneNumber || "",
        });
      } catch (err) {
        setError("Không thể tải thông tin tài khoản. Vui lòng thử lại sau.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  const profileName = useMemo(() => {
    const fullName = `${form.firstName} ${form.lastName}`.trim();
    return fullName || "Tài khoản khách hàng";
  }, [form.firstName, form.lastName]);

  const initials = useMemo(() => {
    const name = `${form.firstName} ${form.lastName}`.trim();
    if (!name) return "KH";

    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }, [form.firstName, form.lastName]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccessMessage("");

    try {
      await updateMyInfo(form);
      setSuccessMessage("Thông tin tài khoản đã được cập nhật thành công.");
    } catch (err) {
      setError("Không thể lưu thay đổi lúc này. Vui lòng thử lại sau.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AccountSidebarLayout>
        <div className="glass-card flex min-h-[420px] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-100 border-t-primary-500" />
        </div>
      </AccountSidebarLayout>
    );
  }

  return (
    <AccountSidebarLayout>
      <div className="space-y-6">
        <section className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
          <div className="glass-card overflow-hidden">
            <div className="orange-grid p-6 text-white">
              <p className="text-sm uppercase tracking-[0.24em] text-orange-100">Hồ sơ cá nhân</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">{profileName}</h2>
              <p className="mt-2 max-w-sm text-sm text-orange-50/90">
                Email và số điện thoại bên dưới được dùng để nhận vé điện tử, thông báo thay đổi
                lịch trình và hỗ trợ sau bán.
              </p>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4 rounded-[28px] bg-primary-50/80 p-4">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-xl font-semibold text-primary-600 shadow-sm">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-lg font-semibold text-slate-900">{profileName}</p>
                  <p className="truncate text-sm text-slate-500">{form.email || "Chưa có email"}</p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="soft-card flex items-center gap-3 px-4 py-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-primary-600">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Email nhận vé</p>
                    <p className="truncate text-sm font-medium text-slate-700">
                      {form.email || "Chưa cập nhật"}
                    </p>
                  </div>
                </div>

                <div className="soft-card flex items-center gap-3 px-4 py-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-secondary-700">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Số điện thoại</p>
                    <p className="truncate text-sm font-medium text-slate-700">
                      {form.phoneNumber || "Chưa cập nhật"}
                    </p>
                  </div>
                </div>

                <div className="soft-card flex items-center gap-3 px-4 py-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-emerald-700">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Trạng thái tài khoản</p>
                    <p className="text-sm font-medium text-slate-700">Đã xác thực đăng nhập</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section className="glass-card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="section-kicker">Cập nhật tài khoản</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  Hoàn thiện thông tin để nhận vé nhanh hơn
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-500">
                  Mỗi khi bạn đặt vé, hệ thống sẽ ưu tiên dùng thông tin này để gửi xác nhận và hỗ trợ
                  sau thanh toán.
                </p>
              </div>
            </div>

            {error ? (
              <div className="mt-6 rounded-[24px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            {successMessage ? (
              <div className="mt-6 rounded-[24px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {successMessage}
              </div>
            ) : null}

            <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Họ
                  <input
                    className={fieldClassName}
                    name="firstName"
                    value={form.firstName}
                    onChange={handleInputChange}
                    placeholder="Nhập họ của bạn"
                    required
                  />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Tên
                  <input
                    className={fieldClassName}
                    name="lastName"
                    value={form.lastName}
                    onChange={handleInputChange}
                    placeholder="Nhập tên của bạn"
                    required
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-slate-700">
                Email
                <input
                  className={fieldClassName}
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleInputChange}
                  placeholder="email@domain.com"
                  required
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Số điện thoại
                <input
                  className={fieldClassName}
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="Nhập số điện thoại để nhận hỗ trợ"
                />
              </label>

              <div className="rounded-[28px] border border-primary-100 bg-primary-50/70 px-5 py-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-primary-600">
                    <UserRound className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-800">Mẹo nhỏ</p>
                    <p className="mt-1">
                      Dùng đúng email và số điện thoại bạn thường sử dụng để việc tra cứu vé, hoàn
                      tiền hoặc hỗ trợ lịch trình sau này nhanh hơn.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="submit" size="lg" loading={saving}>
                  Lưu thay đổi
                </Button>
              </div>
            </form>
          </section>
        </section>
      </div>
    </AccountSidebarLayout>
  );
};

export default Information;
