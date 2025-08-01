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
import type { BillingInquiryType } from "../types";

interface BillingTableProps {
  filteredBillings: BillingInquiryType[];
  paginatedBillings: BillingInquiryType[];
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onDetailView: (billing: BillingInquiryType) => void;
}

export const BillingTable = ({
  filteredBillings,
  paginatedBillings,
  currentPage,
  totalPages,
  onPageChange,
  onDetailView,
}: BillingTableProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ja-JP", {
      style: "currency",
      currency: "JPY",
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "入金済み":
        return "success";
      case "未払い":
        return "error";
      case "一部入金":
        return "warning";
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
        請求一覧 ({filteredBillings.length}件)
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
                得意先
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                請求日
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                支払期日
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
                入金額
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                残高
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "bold", fontSize: "0.8rem", py: 0.5 }}
              >
                状況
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
                操作
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedBillings.map((billing) => (
              <TableRow key={billing.id} hover>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {billing.customerCode} - {billing.customerName}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {billing.billingDate}
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {billing.dueDate}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {formatCurrency(billing.totalAmount)}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {formatCurrency(billing.paidAmount)}
                </TableCell>
                <TableCell align="right" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {formatCurrency(billing.remainingAmount)}
                </TableCell>
                <TableCell align="center" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  <Chip
                    label={billing.status}
                    color={getStatusColor(billing.status)}
                    size="small"
                    sx={{ fontSize: "0.7rem", height: 20 }}
                  />
                </TableCell>
                <TableCell sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  {billing.salesPerson}
                </TableCell>
                <TableCell align="center" sx={{ fontSize: "0.8rem", py: 0.5 }}>
                  <Button
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => onDetailView(billing)}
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
