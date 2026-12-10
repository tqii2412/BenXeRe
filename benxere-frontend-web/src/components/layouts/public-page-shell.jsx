import { Link } from "react-router-dom";
import Container from "./container";

const PublicPageShell = ({
  eyebrow = "Trải nghiệm công khai",
  title,
  description,
  actions = [],
  children,
}) => {
  return (
    <div className="pb-16">
      <section className="hero-pattern orange-grid border-b border-white/20">
        <Container size="xl" className="py-16 md:py-20">
          <div className="max-w-4xl">
            <span className="feature-pill border-primary-100 bg-primary-50/80 text-primary-700">{eyebrow}</span>
            <h1 className="page-hero-title mt-6 text-secondary-900">{title}</h1>
            <p className="page-hero-copy mt-5 max-w-3xl text-secondary-600">{description}</p>

            {actions.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {actions.map((action) =>
                  action.href ? (
                    <a
                      key={action.label}
                      href={action.href}
                      className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white px-5 py-3 text-sm font-semibold text-primary-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50"
                    >
                      {action.label}
                    </a>
                  ) : (
                    <Link
                      key={action.label}
                      to={action.to}
                      className={[
                        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5",
                        action.variant === "outline"
                          ? "border border-primary-200 bg-white/50 text-secondary-800 hover:bg-primary-50 hover:text-primary-800"
                          : "bg-white text-primary-700 hover:bg-orange-50",
                      ].join(" ")}
                    >
                      {action.label}
                    </Link>
                  )
                )}
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      <Container size="xl" className="-mt-8 space-y-8">
        {children}
      </Container>
    </div>
  );
};

export default PublicPageShell;
