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
import { mockCustomers, type CustomerType } from "../../../shared/mock-data";
import { Search } from "@mui/icons-material";
import type { BillingUpdateSearchCondition } from "../types";

interface SearchFormProps {
  searchCondition: BillingUpdateSearchCondition;
  setSearchCondition: React.Dispatch<
    React.SetStateAction<BillingUpdateSearchCondition>
  >;
  onSearch: () => void;
  onReset: () => void;
}

export const SearchForm = ({
  searchCondition,
  setSearchCondition,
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
              value={searchCondition.customerId || ""}
              onChange={(e) => {
                const customer = mockCustomers.find(
                  (c: CustomerType) => c.id === e.target.value
                );
                setSearchCondition((prev) => ({
                  ...prev,
                  customerId: e.target.value,
                  customerCode: customer?.code || "",
                  customerName: customer?.name || "",
                }));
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
            伝票日付(開始)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={searchCondition.slipDateFrom}
            onChange={(e) =>
              setSearchCondition((prev) => ({
                ...prev,
                slipDateFrom: e.target.value,
              }))
            }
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
            伝票日付(終了)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={searchCondition.slipDateTo}
            onChange={(e) =>
              setSearchCondition((prev) => ({
                ...prev,
                slipDateTo: e.target.value,
              }))
            }
            size="small"
            sx={{
              backgroundColor: "white",
              "& .MuiInputBase-input": { fontSize: "0.8rem", py: 0.3 },
            }}
          />
        </Grid>

        <Grid size={1.0}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            締処理状況
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={searchCondition.isClosed}
              onChange={(e) =>
                setSearchCondition((prev) => ({
                  ...prev,
                  isClosed: e.target.value as typeof searchCondition.isClosed,
                }))
              }
              sx={{
                backgroundColor: "white",
                fontSize: "0.8rem",
                "& .MuiSelect-select": { py: 0.3 },
              }}
            >
              <MenuItem value="全て" sx={{ fontSize: "0.8rem" }}>
                全て
              </MenuItem>
              <MenuItem value="未締" sx={{ fontSize: "0.8rem" }}>
                未締
              </MenuItem>
              <MenuItem value="締済" sx={{ fontSize: "0.8rem" }}>
                締済
              </MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={4.0} sx={{ alignSelf: "center", mt: 2.6 }}>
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
