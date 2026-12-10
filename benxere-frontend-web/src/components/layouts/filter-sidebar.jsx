import { Building2, ChevronLeft, ChevronRight, Filter, HandCoins, Truck } from "lucide-react";

const FilterSidebar = ({
  priceRange,
  handlePriceChange,
  selectedCompany,
  handleCompanyChange,
  selectedType,
  handleTypeChange,
  companies = [],
  busTypes = [],
  isExpanded = true,
  onToggleExpand,
}) => {
  const wrapperClasses = isExpanded
    ? "sticky top-24 rounded-[1.75rem] border border-orange-100 bg-white p-5 shadow-sm"
    : "sticky top-24 flex h-48 items-center justify-center rounded-[1.75rem] border border-orange-100 bg-white p-3 shadow-sm";

  if (!isExpanded) {
    return (
      <aside className={wrapperClasses}>
        <button
          type="button"
          onClick={onToggleExpand}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-orange-100 bg-orange-50 text-primary-600 transition-colors hover:bg-primary-50"
          aria-label="Mo bo loc"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </aside>
    );
  }

  return (
    <aside className={wrapperClasses}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary-700">
            <Filter className="h-4 w-4" />
            Bộ lọc
          </div>
          <h2 className="mt-2 text-xl font-extrabold text-secondary-900">Điều chỉnh kết quả</h2>
        </div>
        <button
          type="button"
          onClick={onToggleExpand}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-orange-100 bg-orange-50 text-primary-600 transition-colors hover:bg-primary-50"
          aria-label="Thu gon "
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 space-y-5">
        <section className="soft-card p-4">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-secondary-800">
            <HandCoins className="h-4 w-4 text-primary-600" />
            Mức giá
          </div>

          <div className="mt-4 grid gap-3">
            <label className="text-sm font-semibold text-secondary-700">
              Giá từ
              <input
                type="number"
                min="0"
                max={priceRange.max}
                value={priceRange.min}
                onChange={(event) => handlePriceChange("min", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-orange-100 bg-white px-4 py-3 text-sm font-semibold text-secondary-900 outline-none transition-colors focus:border-primary-400"
              />
            </label>

            <label className="text-sm font-semibold text-secondary-700">
              Giá đến
              <input
                type="number"
                min={priceRange.min}
                max="500000"
                value={priceRange.max}
                onChange={(event) => handlePriceChange("max", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-orange-100 bg-white px-4 py-3 text-sm font-semibold text-secondary-900 outline-none transition-colors focus:border-primary-400"
              />
            </label>

            <div className="rounded-2xl bg-orange-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary-700">
              {Number(priceRange.min || 0).toLocaleString("vi-VN")}d - {Number(priceRange.max || 0).toLocaleString("vi-VN")}d
            </div>
          </div>
        </section>

        <section className="soft-card p-4">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-secondary-800">
            <Building2 className="h-4 w-4 text-secondary-700" />
            Nhà Xe
          </div>
          <select
            value={selectedCompany}
            onChange={handleCompanyChange}
            className="mt-4 w-full rounded-2xl border border-orange-100 bg-white px-4 py-3 text-sm font-semibold text-secondary-900 outline-none transition-colors focus:border-primary-400"
          >
            <option value="">Tất cả nhà xe</option>
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </section>

        <section className="soft-card p-4">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-secondary-800">
            <Truck className="h-4 w-4 text-secondary-700" />
            Loại xe
          </div>
          <select
            value={selectedType}
            onChange={handleTypeChange}
            className="mt-4 w-full rounded-2xl border border-orange-100 bg-white px-4 py-3 text-sm font-semibold text-secondary-900 outline-none transition-colors focus:border-primary-400"
          >
            <option value="">Tất cả loại xe</option>
            {busTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </section>
      </div>
    </aside>
  );
};

export default FilterSidebar;
