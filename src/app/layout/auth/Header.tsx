import { Box, Typography, useTheme } from "@mui/material";
import { useMediaQuery } from "@mui/material";
import logo from "@assets/logo2.png";
import { APP_TITLE } from "@config/constants";

const Header = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));

  const padding = isLargeScreen ? theme.spacing(2) : theme.spacing(1);
  const imagePadding = isLargeScreen ? theme.spacing(2) : theme.spacing(1);
  const imageWidth = isLargeScreen ? '150px' : '100px';
  const fontSize = isLargeScreen ? theme.typography.pxToRem(30) : theme.typography.pxToRem(24);

  return (
    <Box textAlign="center" sx={{ padding: padding }}>
      <Box
        component="img"
        alt="logo"
        src={logo}
        sx={{
          padding: imagePadding,
          width: imageWidth,
        }}
      />
      <Typography
        color="text.primary"
        sx={{
          fontSize: fontSize,
          fontWeight: theme.typography.fontWeightBold,
        }}
      >
        {APP_TITLE}
      </Typography>
    </Box>
  );
};

export default Header; 