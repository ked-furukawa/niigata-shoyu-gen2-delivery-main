import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Checkbox,
  TextField,
  Chip,
  Pagination,
  CircularProgress,
} from "@mui/material";
import { Update, CheckCircle } from "@mui/icons-material";
import { useState } from "react";
import type { BillingUpdateType } from "../types";

interface UpdateTableProps {
  filteredData: BillingUpdateType[];
  paginatedData: BillingUpdateType[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onUpdateSelection: (id: string, isSelected: boolean) => void;
  onUpdateMemo: (id: string, memo: string) => void;
  onExecuteClosing: () => Promise<void>;
}

export const UpdateTable = ({
  filteredData,
  paginatedData,
  currentPage,
  totalPages,
  onPageChange,
  onUpdateSelection,
  onUpdateMemo,
  onExecuteClosing,
}: UpdateTableProps) => {
  const [loading, setLoading] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(amount);
  };

  const selectedItems = filteredData.filter(
    (item) => item.isSelected && !item.isClosed
  );
  const canExecute = selectedItems.length > 0 && !loading;

  const handleSelectAll = () => {
    const unClosedItems = paginatedData.filter((item) => !item.isClosed);
    const allSelected = unClosedItems.every((item) => item.isSelected);

    unClosedItems.forEach((item) => {
      onUpdateSelection(item.id, !allSelected);
    });
  };

  const handleExecuteClosing = async () => {
    if (!canExecute) return;

    setLoading(true);

    try {
      await onExecuteClosing();
    } catch (error) {
      console.error("締処理エラー:", error);
    } finally {
      setLoading(false);
    }
  };

  const unClosedItems = paginatedData.filter((item) => !item.isClosed);
  const allSelected =
    unClosedItems.length > 0 && unClosedItems.every((item) => item.isSelected);
  const someSelected =
    unClosedItems.some((item) => item.isSelected) && !allSelected;

  return (
    <Box sx={{ mb: 1 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
        }}
      >
        <Typography
          variant="body2"
          sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
        >
          売上締次更新一覧 ({filteredData.length}件) | 選択済み:{" "}
          {selectedItems.length}件
        </Typography>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          <Button
            variant="contained"
            startIcon={loading ? <CircularProgress size={16} /> : <Update />}
            onClick={handleExecuteClosing}
            disabled={!canExecute}
            size="small"
            sx={{ fontSize: "0.8rem" }}
          >
            {loading ? "処理中..." : `締処理実行 (${selectedItems.length}件)`}
          </Button>
        </Box>
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ backgroundColor: "white" }}
      >
        <Table size="small">
          <TableHead sx={{ backgroundColor: "#f0f0f0" }}>
            <TableRow>
              <TableCell
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  py: 0.5,
                  width: 50,
                }}
              >
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={handleSelectAll}
                  size="small"
                  disabled={unClosedItems.length === 0}
                />
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                伝票No.
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                伝票日付
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                得意先
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                請求金額
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                税込金額
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                営業担当
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                締処理状況
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                メモ
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((item) => (
              <TableRow key={item.id} hover>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  <Checkbox
                    checked={item.isSelected}
                    onChange={(e) =>
                      onUpdateSelection(item.id, e.target.checked)
                    }
                    size="small"
                    disabled={item.isClosed}
                  />
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {item.slipNo}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {item.slipDate}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {item.customerCode} - {item.customerName}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {formatCurrency(item.billingAmount)}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {formatCurrency(item.totalAmount)}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {item.salesPerson}
                </TableCell>
                <TableCell align="center" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  <Chip
                    label={item.isClosed ? "締済" : "未締"}
                    color={item.isClosed ? "success" : "default"}
                    size="small"
                    icon={item.isClosed ? <CheckCircle /> : undefined}
                    sx={{ fontSize: "0.7rem", height: 20 }}
                  />
                  {item.isClosed && item.closingDate && (
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        fontSize: "0.65rem",
                        color: "text.secondary",
                      }}
                    >
                      {item.closingDate}
                    </Typography>
                  )}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  <TextField
                    value={item.memo || ""}
                    onChange={(e) => onUpdateMemo(item.id, e.target.value)}
                    size="small"
                    multiline
                    fullWidth
                    maxRows={2}
                    disabled={item.isClosed}
                    sx={{
                      "& .MuiInputBase-input": { fontSize: "0.7rem", py: 0.2 },
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => onPageChange(page)}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
};
