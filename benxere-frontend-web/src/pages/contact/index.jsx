import { ExternalLink, Mail, MapPinned, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import PublicPageShell from "../../components/layouts/public-page-shell";
import { contactChannels, faqSections, officeLocations } from "../../constants/public-content";
import usePublicContent from "../../hooks/use-public-content";

const ContactPage = () => {
  const content = usePublicContent();
  const channels = content.contactChannels || contactChannels;
  const offices = content.officeLocations || officeLocations;
  const faqs = content.faqSections || faqSections;

  return (
    <PublicPageShell
      eyebrow="Liên hệ"
      title="Hỗ trợ đặt vé, đối soát thanh toán và thông tin phòng vé"
      description="Trang liên hệ được bố trí lại để người dùng nhanh chóng tìm thấy hotline, email và các điểm hỗ trợ chính cho hành trình của mình."
      actions={[
        { label: "Gọi tổng đài", href: "tel:19006067" },
        { label: "Xem FAQ", to: "/faq", variant: "outline" },
      ]}
    >
      <section className="grid gap-6 lg:grid-cols-3">
        {channels.map((channel, index) => {
          const Icon = [PhoneCall, Mail, ExternalLink][index] || PhoneCall;
          const isInternal = channel.href.startsWith("/");

          return (
            <article key={channel.title} className="public-section px-6 py-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-secondary-500">{channel.title}</div>
              <div className="mt-2 text-2xl font-extrabold text-secondary-900">{channel.value}</div>
              <p className="mt-3 text-sm leading-7 text-secondary-600">{channel.description}</p>
              <div className="mt-5">
                {isInternal ? (
                  <Link to={channel.href} className="text-sm font-semibold text-primary-700 hover:text-primary-800">
                    Mở trang này
                  </Link>
                ) : (
                  <a href={channel.href} className="text-sm font-semibold text-primary-700 hover:text-primary-800">
                    Kết nối ngay
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="public-section px-6 py-8 md:px-8">
          <span className="section-kicker">Mạng lưới phòng vé</span>
          <div className="mt-6 grid gap-4">
            {offices.map((office) => (
              <article key={office.city} className="soft-card">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary-50 text-secondary-700">
                    <MapPinned className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-secondary-900">{office.city}</h2>
                    <p className="mt-2 text-sm leading-7 text-secondary-600">{office.address}</p>
                    <div className="mt-3 inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-primary-700">
                      Giờ hỗ trợ: {office.hours}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-secondary-600">{office.note}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="public-section-muted px-6 py-8 md:px-8">
          <span className="section-kicker">Các câu hỏi được hỏi nhanh</span>
          <div className="mt-6 space-y-4">
            {faqs.flatMap((section) => section.items).slice(0, 4).map((item) => (
              <article key={item.question} className="rounded-[1.5rem] border border-white/70 bg-white/90 p-5 shadow-sm">
                <h3 className="text-base font-extrabold text-secondary-900">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-secondary-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
};

export default ContactPage;
