import React from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Checkbox,
  TextField,
  Typography,
  IconButton,
  Collapse,
  Box,
} from "@mui/material";
import { ExpandMore, ExpandLess } from "@mui/icons-material";
import type { SalesSlipChecklist } from "../../../shared/mock-data";

interface ChecklistTableProps {
  filteredData: SalesSlipChecklist[];
  paginatedData: SalesSlipChecklist[];
  currentPage: number;
  onPageChange: (page: number) => void;
  expandedSlips: Set<string>;
  onToggleExpansion: (slipId: string) => void;
  onUpdateCheck: (slipId: string, checked: boolean) => void;
  onUpdateMemo: (slipId: string, memo: string) => void;
}

export const ChecklistTable = ({
  filteredData,
  paginatedData,
  currentPage,
  onPageChange,
  expandedSlips,
  onToggleExpansion,
  onUpdateCheck,
  onUpdateMemo,
}: ChecklistTableProps) => {
  const handleChangePage = (_event: unknown, newPage: number) => {
    onPageChange(newPage);
  };

  const handleChangeRowsPerPage = (
    _event: React.ChangeEvent<HTMLInputElement>
  ) => {
    // ページ数変更処理は親コンポーネントに委ねるか、hooks内で処理
  };

  const formatCurrency = (amount: number) => {
    return `¥${amount.toLocaleString()}`;
  };

  return (
    <Paper sx={{ mt: 2 }}>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  width: "40px",
                  whiteSpace: "nowrap",
                }}
              >
                展開
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  width: "40px",
                  whiteSpace: "nowrap",
                }}
              >
                ✓
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  width: "120px",
                  whiteSpace: "nowrap",
                }}
              >
                伝票No.
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  width: "120px",
                  whiteSpace: "nowrap",
                }}
              >
                伝票日付
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  width: "200px",
                  whiteSpace: "nowrap",
                }}
              >
                得意先
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  width: "80px",
                  whiteSpace: "nowrap",
                }}
              >
                商品件数
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  width: "120px",
                  whiteSpace: "nowrap",
                }}
              >
                合計金額
              </TableCell>
              <TableCell
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  whiteSpace: "nowrap",
                }}
              >
                メモ
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((slip) => {
              const isExpanded = expandedSlips.has(slip.id);
              return (
                <>
                  {/* メイン行（伝票情報） */}
                  <TableRow
                    key={slip.id}
                    sx={{
                      backgroundColor: slip.checked ? "#e8f5e8" : "white",
                      "&:hover": { backgroundColor: "#f0f0f0" },
                    }}
                  >
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => onToggleExpansion(slip.id)}
                        sx={{ padding: 0.2 }}
                      >
                        {isExpanded ? (
                          <ExpandLess sx={{ fontSize: "1rem" }} />
                        ) : (
                          <ExpandMore sx={{ fontSize: "1rem" }} />
                        )}
                      </IconButton>
                    </TableCell>
                    <TableCell>
                      <Checkbox
                        checked={slip.checked}
                        onChange={(e) =>
                          onUpdateCheck(slip.id, e.target.checked)
                        }
                        size="small"
                        sx={{
                          padding: 0.2,
                          "& .MuiSvgIcon-root": { fontSize: "0.9rem" },
                        }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      {slip.slipNo}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      {slip.slipDate}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      {slip.customerCode} - {slip.customerName}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem", textAlign: "center" }}>
                      {slip.itemCount}件
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem", textAlign: "right" }}>
                      {formatCurrency(slip.totalAmount)}
                    </TableCell>
                    <TableCell sx={{ fontSize: "0.8rem" }}>
                      <TextField
                        value={slip.memo || ""}
                        onChange={(e) => onUpdateMemo(slip.id, e.target.value)}
                        size="small"
                        variant="standard"
                        placeholder="メモを入力"
                        sx={{
                          "& .MuiInputBase-input": {
                            fontSize: "0.8rem",
                            py: 0.2,
                          },
                        }}
                      />
                    </TableCell>
                  </TableRow>

                  {/* 展開された明細行 */}
                  <TableRow
                    sx={{
                      backgroundColor: isExpanded ? "#fce4ec" : "transparent",
                    }}
                  >
                    <TableCell
                      colSpan={8}
                      sx={{ paddingTop: 0, paddingBottom: 0, border: "none" }}
                    >
                      <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                        <Box
                          sx={{
                            margin: 1,
                            backgroundColor: "#fafafa",
                            borderRadius: 1,
                          }}
                        >
                          <Typography
                            variant="subtitle2"
                            sx={{
                              fontSize: "0.75rem",
                              p: 1,
                              fontWeight: "bold",
                            }}
                          >
                            商品明細
                          </Typography>
                          <Table
                            size="small"
                            sx={{
                              "& .MuiTableCell-root": {
                                border: "1px solid #ddd",
                                py: 0.2,
                                px: 0.3,
                                fontSize: "0.7rem",
                              },
                              "& .MuiTableHead-root .MuiTableRow-root:first-of-type .MuiTableCell-root":
                                {
                                  backgroundColor: "#f0f0f0",
                                  fontWeight: "bold",
                                  borderBottom: "none",
                                },
                              "& .MuiTableHead-root .MuiTableRow-root:last-of-type .MuiTableCell-root":
                                {
                                  backgroundColor: "#f0f0f0",
                                  fontWeight: "bold",
                                  borderTop: "none",
                                },
                            }}
                          >
                            <TableHead>
                              <TableRow>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "30px",
                                  }}
                                  rowSpan={2}
                                >
                                  区
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "80px",
                                  }}
                                  rowSpan={2}
                                >
                                  品目コード
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "120px",
                                  }}
                                >
                                  品名
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "50px",
                                  }}
                                >
                                  数量
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "40px",
                                  }}
                                >
                                  単位
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "70px",
                                  }}
                                >
                                  単価
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "80px",
                                  }}
                                >
                                  金額
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "40px",
                                  }}
                                >
                                  課税
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "100px",
                                  }}
                                >
                                  明細摘要
                                </TableCell>
                              </TableRow>
                              <TableRow>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "120px",
                                  }}
                                >
                                  規格
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "50px",
                                  }}
                                >
                                  在庫数
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "40px",
                                  }}
                                >
                                  入数
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "70px",
                                  }}
                                >
                                  原価
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "80px",
                                  }}
                                >
                                  特価
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "40px",
                                  }}
                                >
                                  税率
                                </TableCell>
                                <TableCell
                                  align="center"
                                  sx={{
                                    whiteSpace: "nowrap",
                                    width: "100px",
                                  }}
                                >
                                  在庫引当
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {slip.items.map((item) => (
                                <React.Fragment key={item.id}>
                                  <TableRow key={`${item.id}-1`}>
                                    <TableCell align="center" rowSpan={2}>
                                      {item.category === "1"
                                        ? "売上"
                                        : item.category === "2"
                                          ? "返品"
                                          : item.category === "3"
                                            ? "値引"
                                            : ""}
                                    </TableCell>
                                    <TableCell rowSpan={2}>
                                      {item.productCode}
                                    </TableCell>
                                    <TableCell>{item.productName}</TableCell>
                                    <TableCell align="center">
                                      {item.quantity}
                                    </TableCell>
                                    <TableCell align="center">
                                      {item.unit}
                                    </TableCell>
                                    <TableCell align="center">
                                      {formatCurrency(item.unitPrice)}
                                    </TableCell>
                                    <TableCell align="center">
                                      {formatCurrency(item.amount)}
                                    </TableCell>
                                    <TableCell align="center">
                                      {item.taxType}
                                    </TableCell>
                                    <TableCell>{item.itemMemo}</TableCell>
                                  </TableRow>
                                  <TableRow key={`${item.id}-2`}>
                                    <TableCell>{item.specification}</TableCell>
                                    <TableCell align="center">
                                      {item.stockQuantity}
                                    </TableCell>
                                    <TableCell align="center">
                                      {item.packingCount}
                                    </TableCell>
                                    <TableCell align="center">
                                      {formatCurrency(item.costPrice)}
                                    </TableCell>
                                    <TableCell align="center">
                                      {item.specialPrice > 0
                                        ? formatCurrency(item.specialPrice)
                                        : "-"}
                                    </TableCell>
                                    <TableCell align="center">
                                      {item.taxRate}%
                                    </TableCell>
                                    <TableCell align="center">
                                      {item.stockAllocation || "-"}
                                    </TableCell>
                                  </TableRow>
                                </React.Fragment>
                              ))}
                            </TableBody>
                          </Table>
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredData.length}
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
