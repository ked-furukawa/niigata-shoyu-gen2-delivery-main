import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import type { SalesHeaderSectionProps } from "../types";

const getTextFieldStyles = (readOnly: boolean) => ({
  backgroundColor: "white",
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

export const SalesHeaderSection = ({
  salesDate,
  billingDeadline,
  monthlyDeadline,
  inputPersonCode,
  inputPersonName,
  salesPersonCode,
  salesPersonName,
  departmentCode,
  departmentName,
  directDeliveryCode,
  directDeliveryName,
  requester,
  tel,
  expectedArrival,
  memo,
  confidential,
  onFieldChange,
  disabled,
  readOnly = false,
}: SalesHeaderSectionProps) => {
  const isFieldDisabled = disabled || readOnly;
  const isActuallyDisabled = readOnly ? false : disabled;
  return (
    <Box sx={{ py: 1 }}>
      <Grid container spacing={1}>
        <Grid size={2}>
          <Box sx={{ height: "100%" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "60px",
                  flexShrink: 0,
                }}
              >
                売上日
              </Typography>
              <TextField
                fullWidth
                size="small"
                type="date"
                value={salesDate}
                onChange={(e) => onFieldChange("salesDate", e.target.value)}
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={getTextFieldStyles(readOnly)}
              />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "60px",
                  flexShrink: 0,
                }}
              >
                請求締
              </Typography>
              <TextField
                fullWidth
                size="small"
                type="date"
                value={billingDeadline}
                onChange={(e) =>
                  onFieldChange("billingDeadline", e.target.value)
                }
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={getTextFieldStyles(readOnly)}
              />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "60px",
                  flexShrink: 0,
                }}
              >
                月次締
              </Typography>
              <TextField
                fullWidth
                size="small"
                type="date"
                value={monthlyDeadline}
                onChange={(e) =>
                  onFieldChange("monthlyDeadline", e.target.value)
                }
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={getTextFieldStyles(readOnly)}
              />
            </Box>
          </Box>
        </Grid>

        <Grid size={3}>
          <Box sx={{ height: "100%" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "70px",
                  flexShrink: 0,
                }}
              >
                入力担当
              </Typography>
              <Box sx={{ display: "flex", gap: 0.5, flex: 1 }}>
                <TextField
                  size="small"
                  value={inputPersonCode}
                  onChange={(e) =>
                    onFieldChange("inputPersonCode", e.target.value)
                  }
                  placeholder="コード"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={{
                    ...getTextFieldStyles(readOnly),
                    width: "100px",
                  }}
                />
                <TextField
                  size="small"
                  value={inputPersonName}
                  onChange={(e) =>
                    onFieldChange("inputPersonName", e.target.value)
                  }
                  placeholder="担当者名"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={getTextFieldStyles(readOnly)}
                />
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "70px",
                  flexShrink: 0,
                }}
              >
                営業担当
              </Typography>
              <Box sx={{ display: "flex", gap: 0.5, flex: 1 }}>
                <TextField
                  size="small"
                  value={salesPersonCode}
                  onChange={(e) =>
                    onFieldChange("salesPersonCode", e.target.value)
                  }
                  placeholder="コード"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={{
                    ...getTextFieldStyles(readOnly),
                    width: "100px",
                  }}
                />
                <TextField
                  size="small"
                  value={salesPersonName}
                  onChange={(e) =>
                    onFieldChange("salesPersonName", e.target.value)
                  }
                  placeholder="営業担当者名"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={getTextFieldStyles(readOnly)}
                />
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "70px",
                  flexShrink: 0,
                }}
              >
                担当部署
              </Typography>
              <Box sx={{ display: "flex", gap: 0.5, flex: 1 }}>
                <TextField
                  size="small"
                  value={departmentCode}
                  onChange={(e) =>
                    onFieldChange("departmentCode", e.target.value)
                  }
                  placeholder="コード"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={{
                    ...getTextFieldStyles(readOnly),
                    width: "100px",
                  }}
                />
                <TextField
                  size="small"
                  value={departmentName}
                  onChange={(e) =>
                    onFieldChange("departmentName", e.target.value)
                  }
                  placeholder="部署名"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={getTextFieldStyles(readOnly)}
                />
              </Box>
            </Box>
          </Box>
        </Grid>

        <Grid size={3}>
          <Box sx={{ height: "100%" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "50px",
                  flexShrink: 0,
                }}
              >
                直送先
              </Typography>
              <Box sx={{ display: "flex", gap: 0.5, flex: 1 }}>
                <TextField
                  size="small"
                  value={directDeliveryCode}
                  onChange={(e) =>
                    onFieldChange("directDeliveryCode", e.target.value)
                  }
                  placeholder="コード"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={{
                    ...getTextFieldStyles(readOnly),
                    width: "100px",
                  }}
                />
                <TextField
                  size="small"
                  value={directDeliveryName}
                  onChange={(e) =>
                    onFieldChange("directDeliveryName", e.target.value)
                  }
                  placeholder="直送先名"
                  disabled={isActuallyDisabled}
                  InputProps={{
                    readOnly: readOnly,
                  }}
                  sx={getTextFieldStyles(readOnly)}
                />
                <Button
                  size="small"
                  variant="outlined"
                  disabled={isFieldDisabled}
                  sx={{
                    fontSize: "0.6rem",
                    minWidth: "40px",
                    px: 0.5,
                    py: 0.3,
                  }}
                >
                  宛名
                </Button>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "50px",
                  flexShrink: 0,
                }}
              >
                依頼主
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={requester}
                onChange={(e) => onFieldChange("requester", e.target.value)}
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={getTextFieldStyles(readOnly)}
              />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "50px",
                  flexShrink: 0,
                }}
              >
                TEL
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={tel}
                onChange={(e) => onFieldChange("tel", e.target.value)}
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={{
                  ...getTextFieldStyles(readOnly),
                  width: "180px",
                }}
              />
            </Box>
          </Box>
        </Grid>

        <Grid size={4}>
          <Box sx={{ height: "100%" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "70px",
                  flexShrink: 0,
                }}
              >
                到着予定
              </Typography>
              <TextField
                fullWidth
                size="small"
                type="date"
                value={expectedArrival}
                onChange={(e) =>
                  onFieldChange("expectedArrival", e.target.value)
                }
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={getTextFieldStyles(readOnly)}
              />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "70px",
                  flexShrink: 0,
                }}
              >
                備考
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={memo}
                onChange={(e) => onFieldChange("memo", e.target.value)}
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={getTextFieldStyles(readOnly)}
              />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: "bold",
                  fontSize: "0.8rem",
                  width: "70px",
                  flexShrink: 0,
                }}
              >
                社外秘
              </Typography>
              <TextField
                fullWidth
                size="small"
                value={confidential}
                onChange={(e) => onFieldChange("confidential", e.target.value)}
                disabled={isActuallyDisabled}
                InputProps={{
                  readOnly: readOnly,
                }}
                sx={getTextFieldStyles(readOnly)}
              />
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
