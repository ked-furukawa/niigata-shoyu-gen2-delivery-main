import { Box, Button, Grid, Typography } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import type { SalesFooterSectionProps } from "../types";

export const SalesFooterSection = ({
  items,
  onRegister,
  onReset,
  onPrintDeliveryNote,
  onPrintShippingSlip,
  loading,
  message,
  readOnly = false,
}: SalesFooterSectionProps) => {
  const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);
  const taxAmount = Math.floor(totalAmount * 0.1);
  const totalWithTax = totalAmount + taxAmount;
  const grossProfit = items.reduce(
    (sum, item) =>
      sum + (item.amount - item.costPrice * item.quantity * item.packingCount),
    0
  );
  const grossProfitRate =
    totalAmount > 0 ? (grossProfit / totalAmount) * 100 : 0;

  return (
    <Box sx={{ p: 1 }}>
      <Grid container spacing={1} alignItems="center">
        <Grid size={3}>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<PrintIcon />}
              onClick={onPrintDeliveryNote}
              disabled={loading}
              sx={{
                px: 1.5,
                py: 0.5,
                fontSize: "0.7rem",
                minWidth: "auto",
                borderColor: "#1976d2",
                color: "#1976d2",
                "&:hover": {
                  backgroundColor: "#1976d2",
                  color: "white",
                },
              }}
            >
              納品書/控え
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<LocalShippingIcon />}
              onClick={onPrintShippingSlip}
              disabled={loading}
              sx={{
                px: 1.5,
                py: 0.5,
                fontSize: "0.7rem",
                minWidth: "auto",
                borderColor: "#ed6c02",
                color: "#ed6c02",
                "&:hover": {
                  backgroundColor: "#ed6c02",
                  color: "white",
                },
              }}
            >
              送り状/配送
            </Button>
          </Box>
        </Grid>
        <Grid size={5}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
              >
                売上額計：
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2",
                  fontFamily: "monospace",
                  fontSize: "0.8rem",
                }}
              >
                ¥{totalAmount.toLocaleString()}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
              >
                外税額：
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2",
                  fontFamily: "monospace",
                  fontSize: "0.8rem",
                }}
              >
                ¥{taxAmount.toLocaleString()}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
              >
                伝票合計：
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#d32f2f",
                  fontFamily: "monospace",
                  fontSize: "0.9rem",
                }}
              >
                ¥{totalWithTax.toLocaleString()}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
              >
                粗利額：
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#2e7d32",
                  fontFamily: "monospace",
                  fontSize: "0.8rem",
                }}
              >
                ¥{grossProfit.toLocaleString()}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Typography
                variant="body2"
                sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
              >
                粗利率：
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontWeight: "bold",
                  color: "#2e7d32",
                  fontFamily: "monospace",
                  fontSize: "0.8rem",
                }}
              >
                {grossProfitRate.toFixed(1)}%
              </Typography>
            </Box>
          </Box>
        </Grid>

        {!readOnly && (
          <Grid size={4}>
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                onClick={onReset}
                disabled={loading}
                sx={{
                  px: 2,
                  py: 0.5,
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  color: "#d32f2f",
                  borderColor: "#d32f2f",
                  "&:hover": {
                    backgroundColor: "#d32f2f",
                    color: "white",
                  },
                }}
              >
                リセット
              </Button>

              <Button
                variant="contained"
                size="small"
                onClick={onRegister}
                disabled={loading}
                sx={{
                  px: 3,
                  py: 0.5,
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  backgroundColor: "#1976d2",
                  "&:hover": {
                    backgroundColor: "#1565c0",
                  },
                }}
              >
                {loading ? "処理中..." : "登録"}
              </Button>
            </Box>
          </Grid>
        )}
      </Grid>

      {message && (
        <Box sx={{ mt: 1 }}>
          <Typography
            variant="body2"
            sx={{
              color: message.type === "success" ? "#2e7d32" : "#d32f2f",
              fontWeight: "bold",
              fontSize: "0.8rem",
            }}
          >
            {message.text}
          </Typography>
        </Box>
      )}
    </Box>
  );
};
