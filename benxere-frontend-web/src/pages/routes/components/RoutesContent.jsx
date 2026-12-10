import Sidebar from "../../../components/layouts/filter-sidebar";
import Results from "../../../components/Results";

const RoutesContent = ({
  results,
  searching,
  sidebarExpanded,
  setSidebarExpanded,
  priceRange,
  handlePriceChange,
  selectedCompany,
  handleCompanyChange,
  selectedType,
  handleTypeChange,
  uniqueCompanies,
  uniqueBusTypes,
  selectedBus,
  handleDetailClick,
  handleShowSeats,
  handleSectionClick,
  handleCloseDetails,
  showSeats,
  activeSection,
  pickupLocations,
  dropoffLocations,
  loadingLocations,
}) => {
  return (
    <section className="grid gap-6 pb-10 lg:grid-cols-[320px_minmax(0,1fr)]">
      <Sidebar
        priceRange={priceRange}
        handlePriceChange={handlePriceChange}
        selectedCompany={selectedCompany}
        handleCompanyChange={handleCompanyChange}
        selectedType={selectedType}
        handleTypeChange={handleTypeChange}
        isExpanded={sidebarExpanded}
        onToggleExpand={() => setSidebarExpanded(!sidebarExpanded)}
        companies={uniqueCompanies}
        busTypes={uniqueBusTypes}
      />

      <Results
        results={results}
        selectedBus={selectedBus}
        handleDetailClick={handleDetailClick}
        handleShowSeats={handleShowSeats}
        handleSectionClick={handleSectionClick}
        handleCloseDetails={handleCloseDetails}
        showSeats={showSeats}
        activeSection={activeSection}
        loading={searching}
        pickupLocations={pickupLocations}
        dropoffLocations={dropoffLocations}
        loadingLocations={loadingLocations}
      />
    </section>
  );
};

export default RoutesContent;
