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
  Chip,
  Pagination,
} from "@mui/material";
import { Visibility } from "@mui/icons-material";
import type { SalesSlipType } from "../../../shared/mock-data";

interface SalesTableProps {
  filteredSlips: SalesSlipType[];
  paginatedSlips: SalesSlipType[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onDetailView: (slip: SalesSlipType) => void;
}

export const SalesTable = ({
  filteredSlips,
  paginatedSlips,
  currentPage,
  totalPages,
  onPageChange,
  onDetailView,
}: SalesTableProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(amount);
  };

  const getSlipTypeColor = (slipType: string) => {
    switch (slipType) {
      case "1":
        return "primary";
      case "2":
        return "error";
      case "3":
        return "warning";
      case "9":
        return "secondary";
      default:
        return "default";
    }
  };

  return (
    <Box sx={{ mb: 1 }}>
      <Typography
        variant="body2"
        sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
      >
        売上明細一覧 ({filteredSlips.length}件)
      </Typography>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ backgroundColor: "white" }}
      >
        <Table size="small">
          <TableHead sx={{ backgroundColor: "#f0f0f0" }}>
            <TableRow>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                伝票No
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                伝票日付
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                伝票区分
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
                合計金額
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                税込金額
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                操作
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedSlips.map((slip) => (
              <TableRow key={slip.id} hover>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {slip.slipNo}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {slip.slipDate}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  <Chip
                    label={slip.slipTypeName}
                    color={getSlipTypeColor(slip.slipType)}
                    size="small"
                    sx={{ fontSize: "0.7rem", height: 20 }}
                  />
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {slip.customerCode} - {slip.customerName}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {formatCurrency(slip.totalAmount)}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {formatCurrency(slip.totalWithTax)}
                </TableCell>
                <TableCell align="center" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  <Button
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => onDetailView(slip)}
                    sx={{
                      minWidth: "auto",
                      fontSize: "0.7rem",
                      py: 0.2,
                      px: 0.5,
                    }}
                  >
                    詳細
                  </Button>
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
