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
import type { BillingInquirySearchCondition } from "../types";

interface SearchFormProps {
  searchCondition: BillingInquirySearchCondition;
  setSearchCondition: React.Dispatch<
    React.SetStateAction<BillingInquirySearchCondition>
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
            入金状況
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={searchCondition.status}
              onChange={(e) =>
                setSearchCondition((prev) => ({
                  ...prev,
                  status: e.target.value as typeof searchCondition.status,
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
              <MenuItem value="未払い" sx={{ fontSize: "0.8rem" }}>
                未払い
              </MenuItem>
              <MenuItem value="入金済み" sx={{ fontSize: "0.8rem" }}>
                入金済み
              </MenuItem>
              <MenuItem value="一部入金" sx={{ fontSize: "0.8rem" }}>
                一部入金
              </MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      <Grid container spacing={1} alignItems="flex-end" sx={{ mt: 0.5 }}>
        <Grid size={1.5}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            請求日(開始)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={searchCondition.billingDateFrom}
            onChange={(e) =>
              setSearchCondition((prev) => ({
                ...prev,
                billingDateFrom: e.target.value,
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
            請求日(終了)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={searchCondition.billingDateTo}
            onChange={(e) =>
              setSearchCondition((prev) => ({
                ...prev,
                billingDateTo: e.target.value,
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
            支払期日(開始)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={searchCondition.dueDateFrom}
            onChange={(e) =>
              setSearchCondition((prev) => ({
                ...prev,
                dueDateFrom: e.target.value,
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
            支払期日(終了)
          </Typography>
          <TextField
            type="date"
            fullWidth
            value={searchCondition.dueDateTo}
            onChange={(e) =>
              setSearchCondition((prev) => ({
                ...prev,
                dueDateTo: e.target.value,
              }))
            }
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
