import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPinned,
  ShieldCheck,
  Star,
  Ticket,
} from "lucide-react";
import Skeleton from "react-loading-skeleton";
import BusDetails from "./BusDetails";
import LoadingAnimation from "./loading-animation";
import { loadLocations } from "../utils/load-location";
import { getBusImageUrl } from "../constants/common";
import { getRatingsByBus } from "../services/rating-service";

const locations = loadLocations();

const getLocationName = (code) => {
  const location = locations.find((item) => item.value === code);
  return location ? location.label : code;
};

const calculateDuration = (departureTime, arrivalTime) => {
  const start = new Date(departureTime);
  const end = new Date(arrivalTime);
  const diff = end - start;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
};

const formatTime = (value) =>
  new Date(value).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });

const formatDate = (value) =>
  new Date(value).toLocaleDateString("vi-VN", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

const RatingSummary = ({ loading, rating }) => {
  if (loading) {
    return <div className="h-5 w-28 animate-pulse rounded bg-orange-100" />;
  }

  const average = rating?.averageRating || 0;
  const total = rating?.totalRatings || 0;

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-secondary-700">
      <Star className="h-3.5 w-3.5 fill-current text-primary-500" />
      {total > 0 ? `${average.toFixed(1)} / 5 (${total})` : "Chưa có đánh giá"}
    </div>
  );
};

const Results = ({
  results,
  selectedBus,
  handleDetailClick,
  handleShowSeats,
  handleSectionClick,
  handleCloseDetails,
  showSeats,
  activeSection,
  pickupLocations,
  dropoffLocations,
  loading,
}) => {
  const [sortBy, setSortBy] = useState("time");
  const [sortOrder, setSortOrder] = useState("asc");
  const [busRatings, setBusRatings] = useState({});
  const [loadingRatings, setLoadingRatings] = useState({});

  const sortedResults = useMemo(() => {
    return [...results].sort((left, right) => {
      if (sortBy === "price") {
        return sortOrder === "asc"
          ? left.pricePerSeat - right.pricePerSeat
          : right.pricePerSeat - left.pricePerSeat;
      }

      return sortOrder === "asc"
        ? new Date(left.departureTime) - new Date(right.departureTime)
        : new Date(right.departureTime) - new Date(left.departureTime);
    });
  }, [results, sortBy, sortOrder]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }

    setSortBy(field);
    setSortOrder("asc");
  };

  useEffect(() => {
    const fetchRatings = async () => {
      const nextRatings = {};
      const nextLoading = {};
      const uniqueBusIds = [...new Set(results.map((item) => item.bus.busId))];

      for (const busId of uniqueBusIds) {
        if (busRatings[busId]) {
          continue;
        }

        nextLoading[busId] = true;
        try {
          nextRatings[busId] = await getRatingsByBus(busId, 0, 5);
        } catch (error) {
          nextRatings[busId] = { averageRating: 0, totalRatings: 0 };
        } finally {
          nextLoading[busId] = false;
        }
      }

      if (Object.keys(nextRatings).length > 0) {
        setBusRatings((current) => ({ ...current, ...nextRatings }));
        setLoadingRatings((current) => ({ ...current, ...nextLoading }));
      }
    };

    if (results.length > 0) {
      fetchRatings();
    }
  }, [results, busRatings]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="public-section p-8">
          <LoadingAnimation />
        </div>
        <div className="public-section p-8">
          <Skeleton height={220} />
        </div>
      </div>
    );
  }

  if (!results.length) {
    return (
      <div className="public-section p-10 text-center">
        <div className="mx-auto inline-flex rounded-full bg-orange-50 p-4 text-primary-600">
          <Ticket className="h-8 w-8" />
        </div>
        <h3 className="mt-5 text-2xl font-extrabold text-secondary-900">Chưa tìm thấy chuyến xe phù hợp</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-secondary-600">
          Thử đổi ngày khởi hành, mở rộng khoảng giá hoặc chọn điểm đi và điểm đến khác để xem thêm kết quả.
        </p>
      </div>
    );
  }

  const firstRoute = sortedResults[0]?.route;

  return (
    <div className="space-y-5">
      <section className="public-section px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="section-kicker">Kết quả tìm chuyến</div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-secondary-600">
              <span className="rounded-full bg-primary-50 px-3 py-1 font-semibold text-primary-700">
                {results.length} chuyến xe
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPinned className="h-4 w-4 text-primary-500" />
                {getLocationName(firstRoute?.origin)} <ArrowRight className="h-4 w-4" /> {getLocationName(firstRoute?.destination)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => toggleSort("time")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                sortBy === "time" ? "bg-primary-500 text-white" : "bg-orange-50 text-secondary-700 hover:bg-primary-50 hover:text-primary-700"
              }`}
            >
              Sắp xếp giờ {sortBy === "time" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
            </button>
            <button
              type="button"
              onClick={() => toggleSort("price")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                sortBy === "price" ? "bg-primary-500 text-white" : "bg-orange-50 text-secondary-700 hover:bg-primary-50 hover:text-primary-700"
              }`}
            >
              Sắp xếp giá {sortBy === "price" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
            </button>
          </div>
        </div>
      </section>

      {sortedResults.map((result) => {
        const isSelected = selectedBus && selectedBus.scheduleId === result.scheduleId;
        const busImage = getBusImageUrl(
          result.bus.images && result.bus.images.length > 0 ? result.bus.images[0].imageUrl : null
        );

        return (
          <article key={result.scheduleId} className="public-section overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[240px_minmax(0,1fr)]">
              <div className="relative h-56 lg:h-full">
                <img
                  src={busImage}
                  alt={result.bus.companyName}
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.target.onerror = null;
                    event.target.src = "/logo.webp";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/70 via-secondary-900/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="rounded-2xl bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-700">Nhà xe</div>
                    <div className="mt-1 text-lg font-extrabold text-secondary-900">{result.bus.companyName}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-7">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-extrabold text-secondary-900">{result.bus.companyName}</h3>
                      <span className="rounded-full bg-secondary-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-700">
                        {result.bus.type || result.bus.busType || "Xe khách"}
                      </span>
                    </div>
                    <div className="mt-3">
                      <RatingSummary loading={loadingRatings[result.bus.busId]} rating={busRatings[result.bus.busId]} />
                    </div>
                  </div>

                  <div className="rounded-[1.5rem] bg-orange-50 px-4 py-3 text-right">
                    <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-700">Giá từ</div>
                    <div className="mt-1 text-2xl font-extrabold text-secondary-900">
                      {Number(result.pricePerSeat || 0).toLocaleString("vi-VN")}đ
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="soft-card p-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary-700">
                      <CalendarDays className="h-4 w-4" />
                      Khởi hành
                    </div>
                    <div className="mt-3 text-2xl font-extrabold text-secondary-900">{formatTime(result.departureTime)}</div>
                    <div className="mt-1 text-sm text-secondary-600">{formatDate(result.departureTime)}</div>
                  </div>

                  <div className="soft-card p-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary-700">
                      <MapPinned className="h-4 w-4" />
                      Tuyến đường
                    </div>
                    <div className="mt-3 text-base font-bold text-secondary-900">
                      {getLocationName(result.route.origin)} <ArrowRight className="inline h-4 w-4" /> {getLocationName(result.route.destination)}
                    </div>
                    <div className="mt-2 text-sm text-secondary-600">Điểm đón và điểm trả sẽ hiện thêm trong phần chi tiết.</div>
                  </div>

                  <div className="soft-card p-4">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary-700">
                      <Clock3 className="h-4 w-4" />
                      Hành trình
                    </div>
                    <div className="mt-3 text-2xl font-extrabold text-secondary-900">{calculateDuration(result.departureTime, result.arrivalTime)}</div>
                    <div className="mt-1 text-sm text-secondary-600">
                      {result.bus.totalSeats} chỗ trong hệ thống hiện tại
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="feature-pill">
                    <ShieldCheck className="h-4 w-4" />
                    Có thể đặt và thanh toán ngay
                  </span>
                  <span className="feature-pill">
                    <Ticket className="h-4 w-4" />
                    Theo dõi vé trong tài khoản
                  </span>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleDetailClick(result)}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full border border-primary-300 bg-white px-5 py-3 text-sm font-semibold text-primary-700 transition-all duration-200 hover:border-primary-500 hover:bg-primary-50"
                  >
                    Xem thông tin chi tiết
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleDetailClick(result);
                      setTimeout(() => handleShowSeats(), 0);
                    }}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full bg-primary-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-600"
                  >
                    Chọn ghế và đặt vé
                  </button>
                </div>
              </div>
            </div>

            {isSelected ? (
              <div className="border-t border-orange-100 bg-orange-50/30">
                <BusDetails
                  selectedBus={{
                    ...selectedBus,
                    pricePerSeat: result.pricePerSeat,
                    route: result.route,
                    scheduleId: result.scheduleId,
                    departureTime: result.departureTime,
                  }}
                  handleSectionClick={handleSectionClick}
                  handleShowSeats={handleShowSeats}
                  handleCloseDetails={handleCloseDetails}
                  showSeats={showSeats}
                  activeSection={activeSection}
                  pickupLocations={pickupLocations}
                  dropoffLocations={dropoffLocations}
                />
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
};

export default Results;
