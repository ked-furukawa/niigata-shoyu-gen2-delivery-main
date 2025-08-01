import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Chip,
} from "@mui/material";
import { mockBillingDetails } from "../../../shared/mock-data";
import type { BillingInquiryType, BillingDetailType } from "../types";

interface DetailDialogProps {
  open: boolean;
  onClose: () => void;
  selectedBilling: BillingInquiryType | null;
}

export const DetailDialog = ({
  open,
  onClose,
  selectedBilling,
}: DetailDialogProps) => {
  if (!selectedBilling) {
    return null;
  }

  const details: BillingDetailType[] = mockBillingDetails.filter(
    (detail) => detail.billingId === selectedBilling.id
  );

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
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: "grey.100",
          fontWeight: "bold",
          py: 2,
          mb: 1,
        }}
      >
        請求詳細 - {selectedBilling.customerCode} {selectedBilling.customerName}
      </DialogTitle>

      <DialogContent sx={{ p: 2, pb: 0 }}>
        <Grid container spacing={2}>
          <Grid size={12}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              請求基本情報
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              得意先コード
            </Typography>
            <Typography variant="body2">
              {selectedBilling.customerCode}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              得意先名
            </Typography>
            <Typography variant="body2">
              {selectedBilling.customerName}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              請求日
            </Typography>
            <Typography variant="body2">
              {selectedBilling.billingDate}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              支払期日
            </Typography>
            <Typography variant="body2">{selectedBilling.dueDate}</Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              営業担当
            </Typography>
            <Typography variant="body2">
              {selectedBilling.salesPerson}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              担当部署
            </Typography>
            <Typography variant="body2">
              {selectedBilling.department}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              伝票件数
            </Typography>
            <Typography variant="body2">
              {selectedBilling.slipCount}件
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              入金状況
            </Typography>
            <Chip
              label={selectedBilling.status}
              color={getStatusColor(selectedBilling.status)}
              size="small"
              sx={{ fontSize: "0.8rem" }}
            />
          </Grid>

          <Grid size={12} sx={{ mt: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              金額情報
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              請求金額（税抜）
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontWeight: "bold", color: "primary.main" }}
            >
              {formatCurrency(selectedBilling.billingAmount)}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              消費税額
            </Typography>
            <Typography variant="body1">
              {formatCurrency(selectedBilling.taxAmount)}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              請求金額（税込）
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontWeight: "bold", color: "primary.main" }}
            >
              {formatCurrency(selectedBilling.totalAmount)}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              入金額
            </Typography>
            <Typography variant="body1">
              {formatCurrency(selectedBilling.paidAmount)}
            </Typography>
          </Grid>

          <Grid size={3}>
            <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
              残高
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontWeight: "bold",
                color:
                  selectedBilling.remainingAmount > 0
                    ? "error.main"
                    : "success.main",
              }}
            >
              {formatCurrency(selectedBilling.remainingAmount)}
            </Typography>
          </Grid>

          {selectedBilling.memo && (
            <Grid size={12}>
              <Typography variant="body2" sx={{ fontWeight: "bold", mb: 0.5 }}>
                備考
              </Typography>
              <Typography variant="body2">{selectedBilling.memo}</Typography>
            </Grid>
          )}

          {details.length > 0 && (
            <Grid size={12} sx={{ mt: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                請求明細
              </Typography>

              <TableContainer component={Paper} elevation={0}>
                <Table size="small">
                  <TableHead sx={{ backgroundColor: "#f0f0f0" }}>
                    <TableRow>
                      <TableCell
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        伝票No
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        伝票日付
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        商品コード
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        商品名
                      </TableCell>
                      <TableCell
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        規格
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        数量
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        単価
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                      >
                        金額
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {details.map((detail) => (
                      <TableRow key={detail.id} hover>
                        <TableCell sx={{ fontSize: "0.8rem" }}>
                          {detail.slipNo}
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.8rem" }}>
                          {detail.slipDate}
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.8rem" }}>
                          {detail.productId}
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.8rem" }}>
                          {detail.productName}
                        </TableCell>
                        <TableCell sx={{ fontSize: "0.8rem" }}>
                          {detail.specification}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                          {detail.quantity}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                          {formatCurrency(detail.unitPrice)}
                        </TableCell>
                        <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                          {formatCurrency(detail.amount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          )}
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2, pt: 2 }}>
        <Button onClick={onClose} variant="contained">
          閉じる
        </Button>
      </DialogActions>
    </Dialog>
  );
};
