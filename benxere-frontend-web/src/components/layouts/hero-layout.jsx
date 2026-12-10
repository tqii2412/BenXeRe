import { useMemo, useState } from "react";
import { Form, Formik } from "formik";
import { ArrowRightLeft, BusFront, MapPinned, Search, ShieldCheck, Ticket } from "lucide-react";
import SelectField from "../core/form-controls/select-field";
import DatePickerField from "../core/form-controls/date-picker-field";
import Button from "../core/button";
import Container from "./container";

const trustBadges = [
  { icon: ShieldCheck, label: "Thanh toán đa kênh" },
  { icon: Ticket, label: "Theo dõi vé đã đặt" },
  { icon: BusFront, label: "Tuyến liên tỉnh đa dạng" },
];

const HeroLayout = ({ children, locations, validationSchema, handleSearch }) => {
  const [tripType, setTripType] = useState("one-way");

  const initialValues = useMemo(
    () => ({
      from: "",
      to: "",
      date: "",
      returnDate: "",
      service: "Xe khách",
    }),
    []
  );

  return (
    <div>
      <section className="relative overflow-hidden pb-16">
        <div className="hero-pattern orange-grid relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_28%)]" />
          <Container size="xl" className="relative py-14 md:py-20">
            <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.95fr]">
              <div className="pt-4 text-secondary-900">
                <span className="section-kicker border-primary-100 bg-primary-50/80 text-primary-700">
                  Nền tảng đặt vé BenXeRe
                </span>
                <h1 className="page-hero-title mt-6 max-w-2xl text-secondary-900">
                  Tìm chuyến xe nhanh, giữ chỗ gọn và theo dõi hành trình trên một giao diện mới.
                </h1>
                <p className="page-hero-copy mt-5 max-w-2xl text-secondary-600">
                  Public UI được sắp xếp lại theo hướng rõ ràng, dễ thao tác và bám sát những flow
                  backend hiện đang hỗ trợ trong hệ thống.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {trustBadges.map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <div
                        key={badge.label}
                        className="rounded-full border border-primary-100 bg-primary-50/80 px-4 py-2 text-sm font-medium text-secondary-900 shadow-sm backdrop-blur-sm"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          {badge.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSearch}>
                {({ values, setFieldValue }) => {
                  const fromOptions = locations?.filter((item) => item.value !== values.to);
                  const toOptions = locations?.filter((item) => item.value !== values.from);

                  return (
                    <Form className="glass-card relative p-6 md:p-8">
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-700">
                            Tìm chuyến xe
                          </div>
                          <h2 className="mt-2 text-2xl font-extrabold text-secondary-900">
                            Đặt vé theo lịch trình phù hợp
                          </h2>
                        </div>

                        <div className="inline-flex rounded-full border border-orange-100 bg-orange-50 p-1">
                          <button
                            type="button"
                            onClick={() => {
                              setTripType("one-way");
                              setFieldValue("returnDate", "");
                            }}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                              tripType === "one-way" ? "bg-white text-primary-700 shadow-sm" : "text-secondary-600"
                            }`}
                          >
                            Một chiều
                          </button>
                          <button
                            type="button"
                            onClick={() => setTripType("round-trip")}
                            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                              tripType === "round-trip" ? "bg-white text-primary-700 shadow-sm" : "text-secondary-600"
                            }`}
                          >
                            Khứ hồi
                          </button>
                        </div>
                      </div>

                      <div className="grid gap-4">
                        <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr]">
                          <SelectField
                            name="from"
                            label="Điểm đi"
                            placeholder="Chọn điểm khởi hành"
                            options={fromOptions}
                          />
                          <div className="flex items-end justify-center">
                            <button
                              type="button"
                              onClick={() => {
                                const currentFrom = values.from;
                                setFieldValue("from", values.to);
                                setFieldValue("to", currentFrom);
                              }}
                              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-orange-100 bg-orange-50 text-primary-600 transition-colors hover:bg-primary-50"
                              aria-label="Đảo chiều điểm đi và điểm đến"
                            >
                              <ArrowRightLeft className="h-5 w-5" />
                            </button>
                          </div>
                          <SelectField
                            name="to"
                            label="Điểm đến"
                            placeholder="Chọn điểm muốn tới"
                            options={toOptions}
                          />
                        </div>

                        <div className={`grid gap-4 ${tripType === "round-trip" ? "md:grid-cols-2" : "md:grid-cols-1"}`}>
                          <DatePickerField name="date" label="Ngày đi" placeholder="Chọn ngày đi" />
                          {tripType === "round-trip" ? (
                            <DatePickerField
                              name="returnDate"
                              label="Ngày về"
                              placeholder="Chọn ngày về"
                            />
                          ) : null}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-col gap-4 border-t border-orange-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3 text-sm text-secondary-600">
                          <MapPinned className="h-4 w-4 text-primary-500" />
                          Gợi ý: ưu tiên tìm tuyến có ngày khởi hành trong 7 ngày tới.
                        </div>
                        <Button type="submit" size="lg" icon={<Search className="h-4 w-4" />}>
                          Tìm chuyến xe
                        </Button>
                      </div>

                      <div className="mt-4 grid gap-3 rounded-[1.5rem] bg-orange-50/70 p-4 text-sm text-secondary-700 md:grid-cols-3">
                        <div>
                          <div className="font-bold text-secondary-900">1. Tìm lịch trình</div>
                          <div className="mt-1 text-secondary-600">
                            Nhập điểm đi, điểm đến và ngày khởi hành.
                          </div>
                        </div>
                        <div>
                          <div className="font-bold text-secondary-900">2. Chọn ghế</div>
                          <div className="mt-1 text-secondary-600">
                            So sánh giá, giờ xuất bến và vị trí đón trả.
                          </div>
                        </div>
                        <div>
                          <div className="font-bold text-secondary-900">3. Theo dõi vé</div>
                          <div className="mt-1 text-secondary-600">
                            Quản lý đơn và thanh toán ngay trong tài khoản.
                          </div>
                        </div>
                      </div>
                    </Form>
                  );
                }}
              </Formik>
            </div>
          </Container>
        </div>
      </section>

      <Container size="xl" className="space-y-10 pb-8">
        {children}
      </Container>
    </div>
  );
};

export default HeroLayout;
