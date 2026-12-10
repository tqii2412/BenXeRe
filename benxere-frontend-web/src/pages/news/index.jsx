import { CalendarDays, ChevronRight, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";
import PublicPageShell from "../../components/layouts/public-page-shell";
import { newsArticles } from "../../constants/public-content";
import usePublicContent from "../../hooks/use-public-content";

const NewsPage = () => {
  const content = usePublicContent();
  const articles = content.newsArticles || newsArticles;

  return (
    <PublicPageShell
      eyebrow="Tin tức"
      title="Tin tức và cẩm nang hữu ích dành cho hành khách"
      description="Cập nhật các lưu ý trước chuyến đi, kinh nghiệm đặt vé online và hướng dẫn tra cứu thông tin hành trình."
      actions={[
        { label: "Đọc FAQ", to: "/faq" },
        { label: "Về chúng tôi", to: "/about", variant: "outline" },
      ]}
    >
      <section className="grid gap-6 lg:grid-cols-3">
        {articles.map((article, index) => (
          <article key={article.slug} className={index === 0 ? "public-section lg:col-span-2" : "public-section"}>
            <div className="relative h-64 overflow-hidden">
              <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/80 via-secondary-900/10 to-transparent" />
              <div className="absolute left-5 top-5">
                <span className="feature-pill bg-white/90">{article.category}</span>
              </div>
            </div>
            <div className="space-y-4 p-6">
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
              <h2 className="text-2xl font-extrabold text-secondary-900">{article.title}</h2>
              <p className="text-sm leading-7 text-secondary-600">{article.excerpt}</p>
              <Link to={`/news/${article.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800">
                Đọc bài viết <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </PublicPageShell>
  );
};

export default NewsPage;
