import { Box } from "@mui/material";
import { SearchForm } from "./components/SearchForm";
import { UpdateTable } from "./components/UpdateTable";
import { useBillingUpdate } from "./hooks/useBillingUpdate";

export const BillingUpdate = () => {
  const {
    searchCondition,
    setSearchCondition,
    currentPage,
    setCurrentPage,
    filteredData,
    paginatedData,
    totalPages,
    handleSearch,
    handleReset,
    updateItemSelection,
    updateItemMemo,
    executeBulkClosing,
  } = useBillingUpdate();

  return (
    <Box>
      <SearchForm
        searchCondition={searchCondition}
        setSearchCondition={setSearchCondition}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <UpdateTable
        filteredData={filteredData}
        paginatedData={paginatedData}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onUpdateSelection={updateItemSelection}
        onUpdateMemo={updateItemMemo}
        onExecuteClosing={() => executeBulkClosing().then(() => {})}
      />
    </Box>
  );
};
