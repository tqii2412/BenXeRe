import { useEffect, useState } from "react";
import { CalendarDays, ChevronLeft, Newspaper } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import PublicPageShell from "../../components/layouts/public-page-shell";
import { getNewsArticleBySlug, newsArticles } from "../../constants/public-content";
import usePublicContent from "../../hooks/use-public-content";
import { getPublicNewsArticle } from "../../services/public-content-service";

const NewsDetailPage = () => {
  const { slug } = useParams();
  const content = usePublicContent();
  const fallbackArticle = getNewsArticleBySlug(slug);
  const [article, setArticle] = useState(fallbackArticle);

  useEffect(() => {
    let isMounted = true;

    const loadArticle = async () => {
      try {
        const result = await getPublicNewsArticle(slug);
        if (isMounted && result) {
          setArticle(result);
        }
      } catch (error) {
        console.error("Failed to load public news article, using fallback:", error);
      }
    };

    setArticle(fallbackArticle);
    loadArticle();

    return () => {
      isMounted = false;
    };
  }, [fallbackArticle, slug]);

  if (!article) {
    return <Navigate to="/news" replace />;
  }

  const relatedArticles = (content.newsArticles || newsArticles)
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  return (
    <PublicPageShell
      eyebrow={article.category}
      title={article.title}
      description={article.excerpt}
      actions={[
        { label: "Quay lại tin tức", to: "/news", variant: "outline" },
      ]}
    >
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="public-section overflow-hidden">
          <div className="h-80 overflow-hidden">
            <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
          </div>
          <div className="space-y-5 p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-4 text-sm text-secondary-500">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-primary-500" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Newspaper className="h-4 w-4 text-primary-500" />
                {article.readTime}
              </span>
            </div>

            {article.body.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-8 text-secondary-700 md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        <aside className="space-y-6">
          <div className="public-section-muted px-6 py-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-800">Liên kết nhanh</div>
            <div className="mt-4 grid gap-3">
              <Link to="/routes" className="footer-link">Tìm chuyến xe</Link>
              <Link to="/booking-guide" className="footer-link">Hướng dẫn đặt vé</Link>
              <Link to="/ticket-lookup" className="footer-link">Tra cứu vé</Link>
              <Link to="/contact" className="footer-link">Liên hệ hỗ trợ</Link>
            </div>
          </div>

          <div className="public-section px-6 py-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary-800">Bài viết liên quan</div>
            <div className="mt-4 space-y-4">
              {relatedArticles.map((item) => (
                <article key={item.slug} className="rounded-[1.25rem] border border-orange-100 bg-white p-4 shadow-sm">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-700">{item.category}</div>
                  <h3 className="mt-2 text-base font-extrabold text-secondary-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-secondary-600">{item.excerpt}</p>
                  <Link to={`/news/${item.slug}`} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800">
                    <ChevronLeft className="h-4 w-4 rotate-180" />
                    Đọc tiếp
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </PublicPageShell>
  );
};

export default NewsDetailPage;
