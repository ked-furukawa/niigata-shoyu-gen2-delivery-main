import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Typography,
  Chip,
} from "@mui/material";
import type { SalesReportItem } from "../../../shared/mock-data";

interface ReportTableProps {
  reportData: SalesReportItem[];
  paginatedData: SalesReportItem[];
  currentPage: number;
  onPageChange: (page: number) => void;
}

export const ReportTable = ({
  reportData,
  paginatedData,
  currentPage,
  onPageChange,
}: ReportTableProps) => {
  const handleChangePage = (_event: unknown, newPage: number) => {
    onPageChange(newPage);
  };

  const handleChangeRowsPerPage = (
    _event: React.ChangeEvent<HTMLInputElement>
  ) => {
    // ページ数変更処理は親コンポーネントに委ねるか、hooks内で処理
  };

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
    <Paper sx={{ mt: 2 }}>
      <Typography variant="h6" sx={{ p: 2 }}>
        直送先別売上日報
      </Typography>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "grey.100" }}>
              <TableCell rowSpan={2}>直送先コード</TableCell>
              <TableCell rowSpan={2}>直送先名</TableCell>
              <TableCell colSpan={3} align="center">
                当期実績
              </TableCell>
              <TableCell colSpan={3} align="center">
                前年同期実績
              </TableCell>
              <TableCell colSpan={2} align="center">
                成長率
              </TableCell>
            </TableRow>
            <TableRow sx={{ backgroundColor: "grey.100" }}>
              <TableCell align="right">売上金額</TableCell>
              <TableCell align="right">粗利金額</TableCell>
              <TableCell align="right">粗利率</TableCell>
              <TableCell align="right">売上金額</TableCell>
              <TableCell align="right">粗利金額</TableCell>
              <TableCell align="right">粗利率</TableCell>
              <TableCell align="center">売上</TableCell>
              <TableCell align="center">粗利</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedData.map((item) => (
              <TableRow key={item.id} hover>
                <TableCell>{item.directDeliveryCode}</TableCell>
                <TableCell>{item.directDeliveryName}</TableCell>
                <TableCell align="right">
                  ¥{formatCurrency(item.currentSalesAmount)}
                </TableCell>
                <TableCell align="right">
                  ¥{formatCurrency(item.currentProfitAmount)}
                </TableCell>
                <TableCell align="right">
                  {formatRate(item.currentProfitRate)}
                </TableCell>
                <TableCell align="right">
                  ¥{formatCurrency(item.previousSalesAmount)}
                </TableCell>
                <TableCell align="right">
                  ¥{formatCurrency(item.previousProfitAmount)}
                </TableCell>
                <TableCell align="right">
                  {formatRate(item.previousProfitRate)}
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={getGrowthLabel(item.salesGrowthRate)}
                    color={getGrowthColor(item.salesGrowthRate)}
                    size="small"
                  />
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={getGrowthLabel(item.profitGrowthRate)}
                    color={getGrowthColor(item.profitGrowthRate)}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}

            {paginatedData.length === 0 && (
              <TableRow>
                <TableCell colSpan={10} align="center" sx={{ py: 4 }}>
                  データがありません
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={reportData.length}
        page={currentPage}
        onPageChange={handleChangePage}
        rowsPerPage={10}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="表示件数:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} / ${count}件`
        }
      />
    </Paper>
  );
};
