import { Box } from "@mui/material";
import { SearchForm } from "./components/SearchForm";
import { ReportTable } from "./components/ReportTable";
import { SummaryCard } from "./components/SummaryCard";
import { useSalesReport } from "./hooks/useSalesReport";

export const SalesReport = () => {
  const {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    reportData,
    paginatedData,
    summaryData,
    handleSearch,
    handleReset,
  } = useSalesReport();

  return (
    <Box>
      <SearchForm
        searchCondition={searchCondition}
        setSearchCondition={setSearchCondition}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      {summaryData && <SummaryCard summaryData={summaryData} />}

      <ReportTable
        reportData={reportData}
        paginatedData={paginatedData}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </Box>
  );
};
