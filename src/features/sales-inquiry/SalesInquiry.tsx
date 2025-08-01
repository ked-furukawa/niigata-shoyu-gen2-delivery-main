import { useState } from "react";
import { Box } from "@mui/material";
import type { SalesSlipType } from "../../shared/mock-data";
import { SearchForm } from "./components/SearchForm";
import { SalesTable } from "./components/SalesTable";
import { DetailDialog } from "./components/DetailDialog";
import { useSalesInquiry } from "./hooks/useSalesInquiry";

export const SalesInquiry = () => {
  const {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    filteredSlips,
    paginatedSlips,
    totalPages,
    handleSearch,
    handleReset,
  } = useSalesInquiry();

  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedSlip, setSelectedSlip] = useState<SalesSlipType | null>(null);

  const handleDetailView = (slip: SalesSlipType) => {
    setSelectedSlip(slip);
    setDetailDialogOpen(true);
  };

  return (
    <Box>
      <SearchForm
        searchCondition={searchCondition}
        setSearchCondition={setSearchCondition}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <SalesTable
        filteredSlips={filteredSlips}
        paginatedSlips={paginatedSlips}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onDetailView={handleDetailView}
      />

      <DetailDialog
        open={detailDialogOpen}
        onClose={() => setDetailDialogOpen(false)}
        selectedSlip={selectedSlip}
      />
    </Box>
  );
};
