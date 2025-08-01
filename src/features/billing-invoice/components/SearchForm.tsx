import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import { Search } from "@mui/icons-material";
import { mockCustomers, type CustomerType } from "../../../shared/mock-data";

interface SearchFormProps {
  customerId: string;
  fromDate: string;
  toDate: string;
  onCustomerChange: (
    customerId: string,
    customerCode: string,
    customerName: string
  ) => void;
  onFromDateChange: (date: string) => void;
  onToDateChange: (date: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

export const SearchForm = ({
  customerId,
  fromDate,
  toDate,
  onCustomerChange,
  onFromDateChange,
  onToDateChange,
  onSearch,
  onReset,
}: SearchFormProps) => {
  return (
    <Box sx={{ mb: 1 }}>
      <Grid container spacing={1} alignItems="flex-end">
        <Grid size={2.5}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            得意先
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={customerId || ""}
              onChange={(e) => {
                const customer = mockCustomers.find(
                  (c: CustomerType) => c.id === e.target.value
                );
                onCustomerChange(
                  e.target.value,
                  customer?.code || "",
                  customer?.name || ""
                );
              }}
              displayEmpty
              sx={{
                backgroundColor: "white",
                fontSize: "0.8rem",
                "& .MuiSelect-select": { py: 0.3 },
              }}
            >
              <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                全て
              </MenuItem>
              {mockCustomers.map((customer: CustomerType) => (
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
            対象期間(開始)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={fromDate}
            onChange={(e) => onFromDateChange(e.target.value)}
            size="small"
            sx={{
              backgroundColor: "white",
              "& .MuiInputBase-input": { fontSize: "0.8rem", py: 0.3 },
            }}
          />
        </Grid>

        <Grid size={1.5}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            対象期間(終了)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={toDate}
            onChange={(e) => onToDateChange(e.target.value)}
            size="small"
            sx={{
              backgroundColor: "white",
              "& .MuiInputBase-input": { fontSize: "0.8rem", py: 0.3 },
            }}
          />
        </Grid>

        <Grid size={2.5} sx={{ alignSelf: "center", mt: 2.6 }}>
          <Box
            sx={{
              pl: 1,
              display: "flex",
              gap: 1,
              alignItems: "flex-end",
              height: "100%",
            }}
          >
            <Button
              variant="contained"
              startIcon={<Search />}
              onClick={onSearch}
              size="small"
              sx={{ fontSize: "0.8rem", height: "22px" }}
            >
              検索
            </Button>
            <Button
              variant="outlined"
              onClick={onReset}
              size="small"
              sx={{ fontSize: "0.8rem", height: "22px" }}
            >
              リセット
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
