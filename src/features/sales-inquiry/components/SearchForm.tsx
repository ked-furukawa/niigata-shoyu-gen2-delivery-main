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
import { mockCustomers } from "../../../shared/mock-data";
import type { SearchCondition } from "../types";

interface SearchFormProps {
  searchCondition: SearchCondition;
  setSearchCondition: React.Dispatch<React.SetStateAction<SearchCondition>>;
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
        <Grid size={1}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            伝票No.
          </Typography>
          <TextField
            fullWidth
            value={searchCondition.slipNo}
            onChange={(e) =>
              setSearchCondition((prev) => ({
                ...prev,
                slipNo: e.target.value,
              }))
            }
            size="small"
            sx={{
              backgroundColor: "white",
              "& .MuiInputBase-input": { fontSize: "0.8rem", py: 0.3 },
            }}
          />
        </Grid>

        <Grid size={2}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            得意先
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={searchCondition.customerId}
              onChange={(e) =>
                setSearchCondition((prev) => ({
                  ...prev,
                  customerId: e.target.value,
                }))
              }
              displayEmpty
              sx={{
                backgroundColor: "white",
                fontSize: "0.8rem",
                "& .MuiSelect-select": { py: 0.3 },
              }}
            >
              <MenuItem value="" sx={{ fontSize: "0.8rem" }}>
                すべて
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

        <Grid size={3} sx={{ alignSelf: "center", mt: 2.6 }}>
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
