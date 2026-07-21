import { Box, useMediaQuery, useTheme } from "@mui/material";
import Image from "next/image";

const CLEAR_TAX_URL =
  "https://cleartax.in/s/partner-stoxkart?utm_source=stoxkart&utm_medium=banner&utm_campaign=itr_category_broker";

export const ClearTax = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: isMobile ? 0 : 4,
        px: isMobile ? 0 : 2,
      }}
    >
      <Box
        component="a"
        href={CLEAR_TAX_URL}
        target="_blank"
        rel="noopener noreferrer"
        sx={{ maxWidth: "100%" }}
      >
        <Image
          src="/clear-tax/clear-tax.svg"
          alt="Clear Tax"
          height={100}
          width={500}
          style={{
            height: isMobile ? "auto" : "50vh",
            width: "auto",
            maxWidth: "100%",
            cursor: "pointer",
          }}
        />
      </Box>
    </Box>
  );
};
