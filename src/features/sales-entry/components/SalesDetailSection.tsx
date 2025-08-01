import React from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Add, Delete, Inventory, Search } from "@mui/icons-material";
import { mockProducts } from "../../../shared/mock-data";
import type { SalesDetailSectionProps, SalesDetailItemType } from "../types";

const getTextFieldStyles = (readOnly: boolean) => ({
  backgroundColor: "white",
  pointerEvents: readOnly ? "none" : "auto",
  "& .MuiInputBase-input": {
    fontSize: "0.8rem",
    textAlign: "center",
    py: 0.2,
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
  "& .MuiInputBase-input.Mui-disabled": {
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
});

const getDisabledFieldStyles = () => ({
  "& .MuiInputBase-input": {
    fontSize: "0.8rem",
    py: 0.2,
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
  "& .MuiInputBase-input.Mui-disabled": {
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
  backgroundColor: "#f5f5f5",
});

const getSelectStyles = (readOnly: boolean) => ({
  fontSize: "0.8rem",
  pointerEvents: readOnly ? "none" : "auto",
  "& .MuiSelect-select": {
    py: 0.2,
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
  "& .MuiSelect-select.Mui-disabled": {
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
});

const getSpecialPriceFieldStyles = (readOnly: boolean) => ({
  width: "80px",
  pointerEvents: readOnly ? "none" : "auto",
  "& .MuiInputBase-input": {
    fontSize: "0.8rem",
    textAlign: "right",
    py: 0.2,
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
  "& .MuiInputBase-input.Mui-disabled": {
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
});

export const SalesDetailSection = ({
  items,
  onItemChange,
  onAddItem,
  onRemoveItem,
  onStockInquiry,
  onStockAllocation,
  disabled,
  readOnly = false,
}: SalesDetailSectionProps) => {
  const handleProductChange = (index: number, productId: string) => {
    if (readOnly) return;
    const product = mockProducts.find((p) => p.id === productId);
    onItemChange(index, "productId", productId);

    if (product) {
      onItemChange(index, "productName", product.name);
      onItemChange(index, "specification", product.spec || "");
      onItemChange(index, "packingCount", product.packingCount || 1);
      onItemChange(index, "unitPrice", product.price);
      onItemChange(index, "stockQuantity", product.stock);
      onItemChange(index, "costPrice", product.costPrice || 0);

      const quantity = items[index].quantity;
      const finalPrice =
        items[index].isSpecialPrice && items[index].specialPrice > 0
          ? items[index].specialPrice
          : product.price;
      onItemChange(
        index,
        "amount",
        quantity * (product.packingCount || 1) * finalPrice
      );
    }
  };

  const handleQuantityChange = (index: number, quantity: number) => {
    if (readOnly) return;
    onItemChange(index, "quantity", quantity);
    const item = items[index];
    const finalPrice =
      item.isSpecialPrice && item.specialPrice > 0
        ? item.specialPrice
        : item.unitPrice;
    onItemChange(index, "amount", quantity * item.packingCount * finalPrice);
  };

  const handleSpecialPriceToggle = (index: number, isSpecial: boolean) => {
    if (readOnly) return;
    onItemChange(index, "isSpecialPrice", isSpecial);
    const item = items[index];
    const finalPrice =
      isSpecial && item.specialPrice > 0 ? item.specialPrice : item.unitPrice;
    onItemChange(
      index,
      "amount",
      item.quantity * item.packingCount * finalPrice
    );
  };

  const handleSpecialPriceChange = (index: number, price: number) => {
    if (readOnly) return;
    onItemChange(index, "specialPrice", price);
    const item = items[index];
    if (item.isSpecialPrice) {
      onItemChange(index, "amount", item.quantity * item.packingCount * price);
    }
  };

  const isActuallyDisabled = readOnly ? false : disabled;

  const getStockDisplay = (item: SalesDetailItemType) => {
    if (item.packingCount <= 1) return item.stockQuantity.toString();
    return Math.floor(item.stockQuantity / item.packingCount).toString();
  };

  return (
    <Box sx={{ mb: 1 }}>
      <Box
        sx={{
          minHeight: "450px",
          maxHeight: "450px",
          overflow: "auto",
          border: "1px solid #ccc",
        }}
      >
        <Table
          size="small"
          stickyHeader
          sx={{
            width: "100%",
            tableLayout: "fixed",
            "& .MuiTableCell-root": {
              border: "1px solid #ddd",
              py: 0.2,
              px: 0.3,
              fontSize: "0.8rem",
            },
            "& .MuiTableHead-root .MuiTableRow-root": {
              height: "32px",
            },
            "& .MuiTableHead-root .MuiTableRow-root:first-of-type .MuiTableCell-root":
              {
                backgroundColor: "#f0f0f0",
                fontWeight: "bold",
                position: "sticky",
                top: 0,
                zIndex: 2,
                borderBottom: "none",
              },
            "& .MuiTableHead-root .MuiTableRow-root:last-of-type .MuiTableCell-root":
              {
                backgroundColor: "#f0f0f0",
                fontWeight: "bold",
                position: "sticky",
                top: "32px",
                zIndex: 1,
                borderTop: "none",
              },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(4n+1) .MuiTableCell-root, & .MuiTableBody-root .MuiTableRow-root:nth-of-type(4n+2) .MuiTableCell-root":
              {
                backgroundColor: "#ffffff",
              },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(4n+3) .MuiTableCell-root, & .MuiTableBody-root .MuiTableRow-root:nth-of-type(4n+4) .MuiTableCell-root":
              {
                backgroundColor: "#fafafa",
              },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell align="center" sx={{ width: "30px" }} rowSpan={2}>
                行
              </TableCell>
              <TableCell align="center" sx={{ width: "30px" }} rowSpan={2}>
                区
              </TableCell>
              <TableCell align="center" sx={{ width: "80px" }} rowSpan={2}>
                品目コード
              </TableCell>
              <TableCell align="center" sx={{ width: "120px" }}>
                品名
              </TableCell>
              <TableCell align="center" sx={{ width: "50px" }}>
                数量
              </TableCell>
              <TableCell align="center" sx={{ width: "40px" }}>
                単位
              </TableCell>
              <TableCell align="center" sx={{ width: "70px" }}>
                単価
              </TableCell>
              <TableCell align="center" sx={{ width: "80px" }}>
                金額
              </TableCell>
              <TableCell align="center" sx={{ width: "40px" }}>
                課税
              </TableCell>
              <TableCell align="center" sx={{ width: "100px" }}>
                明細摘要
              </TableCell>
              <TableCell align="center" sx={{ width: "20px" }} rowSpan={2}>
                操作
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell align="center" sx={{ width: "120px" }}>
                規格
              </TableCell>
              <TableCell align="center" sx={{ width: "50px" }}>
                在庫数
              </TableCell>
              <TableCell align="center" sx={{ width: "40px" }}>
                入数
              </TableCell>
              <TableCell align="center" sx={{ width: "70px" }}>
                原価
              </TableCell>
              <TableCell align="center" sx={{ width: "80px" }}>
                特価
              </TableCell>
              <TableCell align="center" sx={{ width: "40px" }}>
                税率
              </TableCell>
              <TableCell align="center" sx={{ width: "100px" }}>
                在庫引当
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item, index) => (
              <React.Fragment key={item.id}>
                <TableRow key={`${item.id}-1`}>
                  <TableCell align="center" rowSpan={2}>
                    {index + 1}
                  </TableCell>

                  <TableCell rowSpan={2}>
                    <FormControl size="small" fullWidth>
                      <Select
                        value={item.category}
                        onChange={(e) =>
                          readOnly
                            ? undefined
                            : onItemChange(index, "category", e.target.value)
                        }
                        disabled={isActuallyDisabled}
                        sx={getSelectStyles(readOnly)}
                      >
                        <MenuItem value="1" sx={{ fontSize: "0.8rem" }}>
                          1
                        </MenuItem>
                        <MenuItem value="2" sx={{ fontSize: "0.8rem" }}>
                          2
                        </MenuItem>
                        <MenuItem value="3" sx={{ fontSize: "0.8rem" }}>
                          3
                        </MenuItem>
                        <MenuItem value="8" sx={{ fontSize: "0.8rem" }}>
                          8
                        </MenuItem>
                        <MenuItem value="9" sx={{ fontSize: "0.8rem" }}>
                          9
                        </MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>

                  <TableCell rowSpan={2}>
                    <FormControl size="small" fullWidth>
                      <Select
                        value={item.productId}
                        onChange={(e) =>
                          readOnly
                            ? undefined
                            : handleProductChange(index, e.target.value)
                        }
                        disabled={isActuallyDisabled}
                        displayEmpty
                        sx={getSelectStyles(readOnly)}
                      >
                        <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                          選択
                        </MenuItem>
                        {mockProducts.map((product) => (
                          <MenuItem
                            key={product.id}
                            value={product.id}
                            sx={{ fontSize: "0.8rem" }}
                          >
                            {product.id}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </TableCell>

                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      value={item.productName}
                      disabled
                      sx={getDisabledFieldStyles()}
                    />
                  </TableCell>

                  <TableCell align="center">
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(
                          index,
                          parseInt(e.target.value) || 0
                        )
                      }
                      disabled={isActuallyDisabled}
                      InputProps={{
                        readOnly: readOnly,
                      }}
                      inputProps={{ min: 0 }}
                      sx={{
                        ...getTextFieldStyles(readOnly),
                        "& input[type=number]": {
                          "&::-webkit-outer-spin-button": {
                            appearance: "none",
                            margin: 0,
                          },
                          "&::-webkit-inner-spin-button": {
                            appearance: "none",
                            margin: 0,
                          },
                          "&[type=number]": { appearance: "textfield" },
                        },
                      }}
                    />
                  </TableCell>

                  <TableCell align="center" sx={{ fontSize: "0.8rem" }}>
                    {item.packingCount <= 1 ? "バラ" : "箱"}
                  </TableCell>

                  <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                    ¥{item.unitPrice.toLocaleString()}
                  </TableCell>

                  <TableCell
                    align="right"
                    sx={{ fontWeight: "bold", fontSize: "0.8rem" }}
                  >
                    ¥{item.amount.toLocaleString()}
                  </TableCell>

                  <TableCell align="center" sx={{ fontSize: "0.8rem" }}>
                    {item.taxType || "課税"}
                  </TableCell>

                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      value={item.itemMemo}
                      onChange={(e) =>
                        !readOnly &&
                        onItemChange(index, "itemMemo", e.target.value)
                      }
                      disabled={isActuallyDisabled}
                      InputProps={{
                        readOnly: readOnly,
                      }}
                      sx={{
                        ...getTextFieldStyles(readOnly),
                        "& .MuiInputBase-input": {
                          fontSize: "0.8rem",
                          py: 0.2,
                          color: "#000000 !important",
                          WebkitTextFillColor: "#000000 !important",
                        },
                      }}
                    />
                  </TableCell>

                  <TableCell align="center" rowSpan={2}>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => !readOnly && onRemoveItem(index)}
                      disabled={disabled || readOnly || items.length === 1}
                      sx={{ minWidth: "16px", p: 0.1 }}
                    >
                      <Delete fontSize="inherit" sx={{ fontSize: "0.8rem" }} />
                    </Button>
                  </TableCell>
                </TableRow>

                <TableRow key={`${item.id}-2`}>
                  <TableCell>
                    <TextField
                      size="small"
                      fullWidth
                      value={item.specification}
                      disabled
                      sx={getDisabledFieldStyles()}
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 0.2,
                      }}
                    >
                      <Typography variant="caption" sx={{ fontSize: "0.8rem" }}>
                        {getStockDisplay(item)}
                      </Typography>
                      <Button
                        size="small"
                        onClick={() =>
                          !readOnly && onStockInquiry(item.productId)
                        }
                        disabled={disabled || readOnly || !item.productId}
                        sx={{ minWidth: "16px", p: 0.1 }}
                      >
                        <Search
                          fontSize="inherit"
                          sx={{ fontSize: "0.8rem" }}
                        />
                      </Button>
                    </Box>
                  </TableCell>

                  <TableCell align="center" sx={{ fontSize: "0.8rem" }}>
                    {item.packingCount || 1}
                  </TableCell>

                  <TableCell align="right" sx={{ fontSize: "0.8rem" }}>
                    ¥{item.costPrice.toLocaleString()}
                  </TableCell>

                  <TableCell align="right">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        gap: 0.2,
                      }}
                    >
                      <Checkbox
                        size="small"
                        checked={item.isSpecialPrice}
                        onChange={(e) =>
                          handleSpecialPriceToggle(index, e.target.checked)
                        }
                        disabled={isActuallyDisabled}
                        sx={{
                          p: 0,
                          pointerEvents: readOnly ? "none" : "auto",
                          "& .MuiSvgIcon-root": { fontSize: "0.8rem" },
                        }}
                      />
                      <TextField
                        size="small"
                        type="number"
                        value={item.specialPrice || ""}
                        onChange={(e) =>
                          handleSpecialPriceChange(
                            index,
                            parseInt(e.target.value) || 0
                          )
                        }
                        disabled={
                          (readOnly ? false : disabled) || !item.isSpecialPrice
                        }
                        InputProps={{
                          readOnly: readOnly,
                        }}
                        sx={{
                          ...getSpecialPriceFieldStyles(readOnly),
                          "& input[type=number]": {
                            "&::-webkit-outer-spin-button": {
                              appearance: "none",
                              margin: 0,
                            },
                            "&::-webkit-inner-spin-button": {
                              appearance: "none",
                              margin: 0,
                            },
                            "&[type=number]": { appearance: "textfield" },
                          },
                        }}
                      />
                    </Box>
                  </TableCell>

                  <TableCell align="center" sx={{ fontSize: "0.8rem" }}>
                    {item.taxRate || 10}%
                  </TableCell>

                  <TableCell>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 0.2 }}
                    >
                      <TextField
                        size="small"
                        value={item.stockAllocationNo}
                        disabled
                        sx={{
                          flex: 1,
                          ...getDisabledFieldStyles(),
                        }}
                      />
                      <Button
                        size="small"
                        onClick={() => !readOnly && onStockAllocation(index)}
                        disabled={disabled || readOnly || !item.productId}
                        sx={{ minWidth: "16px", p: 0.1 }}
                      >
                        <Inventory
                          fontSize="inherit"
                          sx={{ fontSize: "0.8rem" }}
                        />
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </Box>

      {!readOnly && (
        <Box sx={{ mt: 0.5, display: "flex", justifyContent: "center" }}>
          <Button
            variant="text"
            startIcon={<Add sx={{ fontSize: "0.8rem" }} />}
            onClick={onAddItem}
            disabled={disabled || readOnly}
            size="small"
            sx={{ fontSize: "0.8rem", py: 0.3 }}
          >
            明細追加
          </Button>
        </Box>
      )}
    </Box>
  );
};
