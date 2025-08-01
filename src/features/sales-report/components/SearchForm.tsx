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
import { mockDirectDeliveries } from "../../../shared/mock-data";
import type { ReportSearchCondition } from "../types";

interface SearchFormProps {
  searchCondition: ReportSearchCondition;
  setSearchCondition: (condition: ReportSearchCondition) => void;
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
        <Grid size={2}>
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", mb: 0.3, fontSize: "0.8rem" }}
          >
            直送先
          </Typography>
          <FormControl fullWidth size="small">
            <Select
              value={searchCondition.directDeliveryId || ""}
              onChange={(e) =>
                setSearchCondition({
                  ...searchCondition,
                  directDeliveryId: e.target.value,
                })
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
              {mockDirectDeliveries.map((delivery) => (
                <MenuItem
                  key={delivery.id}
                  value={delivery.id}
                  sx={{ fontSize: "0.8rem" }}
                >
                  {delivery.code} - {delivery.name}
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
            開始日
          </Typography>
          <TextField
            fullWidth
            type="date"
            value={searchCondition.dateFrom || ""}
            onChange={(e) =>
              setSearchCondition({
                ...searchCondition,
                dateFrom: e.target.value,
              })
            }
            size="small"
            InputLabelProps={{ shrink: true }}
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
            終了日
          </Typography>
          <TextField
            fullWidth
            type="date"
            value={searchCondition.dateTo || ""}
            onChange={(e) =>
              setSearchCondition({
                ...searchCondition,
                dateTo: e.target.value,
              })
            }
            size="small"
            InputLabelProps={{ shrink: true }}
            sx={{
              backgroundColor: "white",
              "& .MuiInputBase-input": { fontSize: "0.8rem", py: 0.3 },
            }}
          />
        </Grid>

        <Grid size={4} sx={{ alignSelf: "center", mt: 2.6 }}>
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
