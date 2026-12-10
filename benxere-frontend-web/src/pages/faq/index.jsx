import PublicPageShell from "../../components/layouts/public-page-shell";
import { faqSections } from "../../constants/public-content";
import usePublicContent from "../../hooks/use-public-content";

const FaqPage = () => {
  const content = usePublicContent();
  const sections = content.faqSections || faqSections;

  return (
    <PublicPageShell
      eyebrow="FAQ"
      title="Giải đáp các câu hỏi phổ biến về đặt vé, thanh toán và tra cứu"
      description="Nội dung FAQ được viết lại để giải thích rõ giới hạn hệ thống hiện tại, đặc biệt là những gì public UI đang hỗ trợ và những gì cần chờ backend bổ sung sau."
      actions={[
        { label: "Tìm chuyến xe", to: "/routes" },
        { label: "Liên hệ tổng đài", href: "tel:19006067" },
      ]}
    >
      <section className="grid gap-6">
        {sections.map((section) => (
          <article key={section.title} className="public-section px-6 py-8 md:px-8">
            <span className="section-kicker">{section.title}</span>
            <div className="mt-6 grid gap-4">
              {section.items.map((item) => (
                <div key={item.question} className="soft-card">
                  <h2 className="text-lg font-extrabold text-secondary-900">{item.question}</h2>
                  <p className="mt-3 text-sm leading-7 text-secondary-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </PublicPageShell>
  );
};

export default FaqPage;
