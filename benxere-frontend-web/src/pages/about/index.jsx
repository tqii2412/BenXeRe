import { ArrowRight, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Link } from "react-router-dom";
import PublicPageShell from "../../components/layouts/public-page-shell";
import {
  aboutPillars,
  companyMilestones,
  companyStats,
  supportNotes,
} from "../../constants/public-content";
import usePublicContent from "../../hooks/use-public-content";

const iconMap = [Target, ShieldCheck, Sparkles];

const AboutPage = () => {
  const content = usePublicContent();
  const stats = content.companyStats || companyStats;
  const pillars = content.aboutPillars || aboutPillars;
  const milestones = content.companyMilestones || companyMilestones;
  const notes = content.supportNotes || supportNotes;

  return (
    <PublicPageShell
      eyebrow="Về chúng tôi"
      title="Nền tảng hỗ trợ tìm chuyến, đặt vé và theo dõi hành trình liên tỉnh"
      description="BenXeRe hướng đến trải nghiệm đặt vé rõ ràng, dễ dùng và thuận tiện cho hành khách trước, trong và sau mỗi chuyến đi."
      actions={[
        { label: "Xem lịch trình", to: "/routes" },
        { label: "Liên hệ hỗ trợ", to: "/contact", variant: "outline" },
      ]}
    >
      <section className="public-section px-6 py-8 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((item) => (
            <article key={item.label} className="soft-card">
              <div className="text-3xl font-extrabold text-primary-700">{item.value}</div>
              <p className="mt-3 text-sm leading-7 text-secondary-600">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="public-section px-6 py-8 md:px-8">
          <span className="section-kicker">Giá trị phục vụ</span>
          <div className="mt-6 grid gap-4">
            {pillars.map((item, index) => {
              const Icon = iconMap[index] || Sparkles;
              return (
                <article key={item.title} className="soft-card flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-secondary-900">{item.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-secondary-600">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="public-section-muted px-6 py-8 md:px-8">
          <span className="section-kicker">Hành trình dịch vụ</span>
          <div className="mt-6 space-y-4">
            {milestones.map((item) => (
              <article
                key={item.title}
                className="rounded-[1.5rem] border border-white/70 bg-white/90 p-5 shadow-sm"
              >
                <div className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-700">
                  {item.title}
                </div>
                <p className="mt-3 text-sm leading-7 text-secondary-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="public-section px-6 py-8 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="section-kicker">Cam kết phục vụ</span>
            <h2 className="section-heading mt-4">
              Ưu tiên một trải nghiệm đặt vé dễ hiểu, minh bạch và thuận tiện cho hành khách ở mọi bước.
            </h2>
            <p className="section-copy mt-4">
              Website được xây dựng để giúp hành khách nhanh chóng tìm được tuyến xe phù hợp, nắm rõ
              thông tin chuyến đi và luôn có điểm tựa hỗ trợ khi cần tra cứu, thay đổi hoặc xác nhận lại vé.
            </p>
          </div>

          <div className="public-section-muted px-6 py-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-800">
              Ghi chú quan trọng
            </div>
            <div className="mt-4 space-y-3">
              {notes.map((note) => (
                <div
                  key={note}
                  className="rounded-[1.25rem] border border-white/70 bg-white/90 p-4 text-sm leading-7 text-secondary-600"
                >
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Link
            to="/booking-guide"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800"
          >
            Xem hướng dẫn đặt vé <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default AboutPage;
