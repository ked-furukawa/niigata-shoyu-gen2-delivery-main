import {
  Box,
  Button,
  FormControl,
  Grid,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { mockCustomers } from "../../../shared/mock-data";
import type { SalesKeySectionProps } from "../types";

const getTextFieldStyles = (readOnly: boolean, isFieldDisabled: boolean) => ({
  backgroundColor: isFieldDisabled ? "#f5f5f5" : "white",
  pointerEvents: readOnly ? "none" : "auto",
  "& .MuiInputBase-input": {
    fontSize: "0.8rem",
    py: 0.3,
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
  "& .MuiInputBase-input.Mui-disabled": {
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
});

const getSelectStyles = (readOnly: boolean, isFieldDisabled: boolean) => ({
  backgroundColor: isFieldDisabled ? "#f5f5f5" : "white",
  fontSize: "0.8rem",
  pointerEvents: readOnly ? "none" : "auto",
  "& .MuiSelect-select": {
    py: 0.3,
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
  "& .MuiSelect-select.Mui-disabled": {
    color: "#000000 !important",
    WebkitTextFillColor: "#000000 !important",
  },
});

export const SalesKeySection = ({
  slipNo,
  customerId,
  slipDate,
  slipType,
  onFieldChange,
  onDisplay,
  isDisplayed,
  readOnly = false,
}: SalesKeySectionProps) => {
  const handleCustomerChange = (value: string) => {
    if (readOnly) return;
    const customer = mockCustomers.find((c) => c.id === value);
    onFieldChange("customerId", value);
    if (customer) {
      onFieldChange("customerCode", customer.code);
      onFieldChange("customerName", customer.name);
    }
  };

  const isFieldDisabled = readOnly || isDisplayed;
  const isActuallyDisabled = readOnly ? false : !slipNo || isDisplayed;

  return (
    <Box sx={{ mb: 1 }}>
      <Grid container spacing={1} alignItems="flex-end">
        <Grid size={1.5}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            伝票No.
          </Typography>
          <TextField
            fullWidth
            size="small"
            value={slipNo}
            onChange={(e) =>
              !readOnly && onFieldChange("slipNo", e.target.value)
            }
            placeholder="自動採番"
            disabled={isActuallyDisabled}
            InputProps={{
              readOnly: readOnly,
            }}
            sx={getTextFieldStyles(readOnly, isFieldDisabled)}
          />
        </Grid>

        <Grid size={2.5}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            得意先
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={customerId}
              onChange={(e) =>
                readOnly ? undefined : handleCustomerChange(e.target.value)
              }
              displayEmpty
              disabled={readOnly ? false : isFieldDisabled}
              sx={getSelectStyles(readOnly, isFieldDisabled)}
            >
              <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                選択してください
              </MenuItem>
              {mockCustomers.map((customer) => (
                <MenuItem
                  key={customer.id}
                  value={customer.id}
                  sx={{ fontSize: "0.8rem" }}
                >
                  {customer.code} - {customer.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid size={1.5}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            伝票日付
          </Typography>
          <TextField
            fullWidth
            size="small"
            type="date"
            value={slipDate}
            onChange={(e) =>
              !readOnly && onFieldChange("slipDate", e.target.value)
            }
            disabled={readOnly ? false : isFieldDisabled}
            InputProps={{
              readOnly: readOnly,
            }}
            sx={getTextFieldStyles(readOnly, isFieldDisabled)}
          />
        </Grid>

        <Grid size={1.5}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            伝票区分
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={slipType}
              onChange={(e) =>
                readOnly ? undefined : onFieldChange("slipType", e.target.value)
              }
              disabled={readOnly ? false : isFieldDisabled}
              sx={getSelectStyles(readOnly, isFieldDisabled)}
            >
              <MenuItem value="1" sx={{ fontSize: "0.8rem" }}>
                1：売上伝票
              </MenuItem>
              <MenuItem value="2" sx={{ fontSize: "0.8rem" }}>
                2：返品伝票
              </MenuItem>
              <MenuItem value="3" sx={{ fontSize: "0.8rem" }}>
                3：値引伝票
              </MenuItem>
              <MenuItem value="9" sx={{ fontSize: "0.8rem" }}>
                9：外税
              </MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {!readOnly && (
          <Grid size={4.2} sx={{ alignSelf: "center", mt: 2.1 }}>
            <Button
              variant="contained"
              onClick={onDisplay}
              disabled={!customerId || !slipDate}
              size="small"
              sx={{
                backgroundColor: isDisplayed ? "#4caf50" : "#1976d2",
                fontSize: "0.8rem",
                height: "22px",
                "&:hover": {
                  backgroundColor: isDisplayed ? "#45a049" : "#1565c0",
                },
              }}
            >
              {isDisplayed ? "表示済み" : "表示"}
            </Button>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};
