import { Box } from "@mui/material";
import { SearchForm } from "./components/SearchForm";
import { ChecklistTable } from "./components/ChecklistTable";
import { useSalesChecklist } from "./hooks/useSalesChecklist";

export const SalesChecklist = () => {
  const {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    filteredData,
    paginatedData,
    handleSearch,
    handleReset,
    expandedSlips,
    toggleSlipExpansion,
    updateSlipCheck,
    updateSlipMemo,
  } = useSalesChecklist();

  return (
    <Box>
      <SearchForm
        searchCondition={searchCondition}
        setSearchCondition={setSearchCondition}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <ChecklistTable
        filteredData={filteredData}
        paginatedData={paginatedData}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        expandedSlips={expandedSlips}
        onToggleExpansion={toggleSlipExpansion}
        onUpdateCheck={updateSlipCheck}
        onUpdateMemo={updateSlipMemo}
      />
    </Box>
  );
};
