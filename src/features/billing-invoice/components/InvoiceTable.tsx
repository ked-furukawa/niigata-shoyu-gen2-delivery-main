import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Button,
  Paper,
  Chip,
} from "@mui/material";
import { Print, Assignment } from "@mui/icons-material";
import type { BillingInvoiceSlipType } from "../types";

interface InvoiceTableProps {
  slips: BillingInvoiceSlipType[];
  selectedSlipIds: string[];
  onSlipToggle: (slipId: string) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onIssue: () => void;
  onPrintInvoice: () => void;
  subtotalAmount: number;
  taxAmount: number;
  totalAmount: number;
  loading: boolean;
}

export const InvoiceTable = ({
  slips,
  selectedSlipIds,
  onSlipToggle,
  onSelectAll,
  onDeselectAll,
  onIssue,
  onPrintInvoice,
  subtotalAmount,
  taxAmount,
  totalAmount,
  loading,
}: InvoiceTableProps) => {
  const allSelected =
    slips.length > 0 &&
    slips.every((slip) => selectedSlipIds.includes(slip.id));
  const someSelected = selectedSlipIds.length > 0 && !allSelected;

  return (
    <Box>
      {slips.length === 0 ? (
        <Box sx={{ mt: 2, p: 2, textAlign: "center", color: "text.secondary" }}>
          <Typography variant="body2">
            請求対象の売上伝票がありません。
          </Typography>
        </Box>
      ) : (
        <>
          <Box
            sx={{
              mb: 1,
              display: "flex",
              gap: 1,
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="contained"
              startIcon={<Assignment />}
              onClick={onIssue}
              disabled={selectedSlipIds.length === 0 || loading}
              size="small"
              sx={{ fontSize: "0.8rem" }}
            >
              請求書発行
            </Button>
            <Button
              variant="outlined"
              startIcon={<Print />}
              onClick={onPrintInvoice}
              disabled={selectedSlipIds.length === 0}
              size="small"
              sx={{ fontSize: "0.8rem" }}
            >
              印刷
            </Button>
          </Box>

          <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox
                      indeterminate={someSelected}
                      checked={allSelected}
                      onChange={allSelected ? onDeselectAll : onSelectAll}
                      size="small"
                    />
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                    伝票No.
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                    伝票日付
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                    得意先コード
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.8rem", fontWeight: "bold" }}>
                    得意先名
                  </TableCell>
                  <TableCell
                    sx={{
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                      textAlign: "center",
                    }}
                  >
                    区分
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontSize: "0.8rem", fontWeight: "bold" }}
                  >
                    金額
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontSize: "0.8rem", fontWeight: "bold" }}
                  >
                    税額
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontSize: "0.8rem", fontWeight: "bold" }}
                  >
                    合計
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {slips.map((slip) => (
                  <TableRow key={slip.id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={selectedSlipIds.includes(slip.id)}
                        onChange={() => onSlipToggle(slip.id)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      {slip.slipNo}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      {slip.slipDate}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      {slip.customerCode}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      {slip.customerName}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem", textAlign: "center" }}>
                      <Chip
                        label="売上"
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                      ¥{slip.amount.toLocaleString()}
                    </TableCell>
                    <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                      ¥{slip.taxAmount.toLocaleString()}
                    </TableCell>
                    <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                      ¥{(slip.amount + slip.taxAmount).toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box
            sx={{ mt: 2, p: 2, backgroundColor: "grey.50", borderRadius: 1 }}
          >
            <Typography variant="h6" sx={{ fontSize: "1rem", mb: 1 }}>
              請求書合計
            </Typography>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
            >
              <Typography sx={{ fontSize: "0.9rem" }}>小計:</Typography>
              <Typography sx={{ fontSize: "0.9rem" }}>
                ¥{subtotalAmount.toLocaleString()}
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}
            >
              <Typography sx={{ fontSize: "0.9rem" }}>消費税:</Typography>
              <Typography sx={{ fontSize: "0.9rem" }}>
                ¥{taxAmount.toLocaleString()}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "bold",
              }}
            >
              <Typography sx={{ fontSize: "1rem" }}>合計:</Typography>
              <Typography sx={{ fontSize: "1rem" }}>
                ¥{totalAmount.toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};
