import { Paper, Grid, Typography, Box, Chip } from "@mui/material";
import type { ReportSummary } from "../types";

interface SummaryCardProps {
  summaryData: ReportSummary;
}

export const SummaryCard = ({ summaryData }: SummaryCardProps) => {
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString();
  };

  const formatRate = (rate: number) => {
    return `${rate.toFixed(1)}%`;
  };

  const getGrowthColor = (rate: number): "success" | "error" | "default" => {
    if (rate > 0) return "success";
    if (rate < 0) return "error";
    return "default";
  };

  const getGrowthLabel = (rate: number) => {
    if (rate > 0) return `+${formatRate(rate)}`;
    return formatRate(rate);
  };

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        集計サマリー
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{ p: 2, border: 1, borderColor: "grey.300", borderRadius: 1 }}
          >
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: "bold" }}>
              当期実績
            </Typography>
            <Typography variant="body2" color="text.secondary">
              売上金額: ¥{formatCurrency(summaryData.totalCurrentSales)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              粗利金額: ¥{formatCurrency(summaryData.totalCurrentProfit)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              粗利率: {formatRate(summaryData.totalCurrentProfitRate)}
            </Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{ p: 2, border: 1, borderColor: "grey.300", borderRadius: 1 }}
          >
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: "bold" }}>
              前年同期実績
            </Typography>
            <Typography variant="body2" color="text.secondary">
              売上金額: ¥{formatCurrency(summaryData.totalPreviousSales)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              粗利金額: ¥{formatCurrency(summaryData.totalPreviousProfit)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              粗利率: {formatRate(summaryData.totalPreviousProfitRate)}
            </Typography>
          </Box>
        </Grid>

        <Grid size={12}>
          <Box
            sx={{
              p: 2,
              border: 1,
              borderColor: "primary.main",
              borderRadius: 1,
              backgroundColor: "primary.50",
            }}
          >
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: "bold" }}>
              前年対比
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="body2">売上成長率:</Typography>
                <Chip
                  label={getGrowthLabel(summaryData.totalSalesGrowthRate)}
                  color={getGrowthColor(summaryData.totalSalesGrowthRate)}
                  size="small"
                />
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="body2">粗利成長率:</Typography>
                <Chip
                  label={getGrowthLabel(summaryData.totalProfitGrowthRate)}
                  color={getGrowthColor(summaryData.totalProfitGrowthRate)}
                  size="small"
                />
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};
