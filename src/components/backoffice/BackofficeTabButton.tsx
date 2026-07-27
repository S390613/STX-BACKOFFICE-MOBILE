import { Box, Typography, IconButton, Divider, useTheme } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { useRouter } from "next/router";
import Image from "next/image";

interface BackofficeTabButtonProps {
  title: string;
  handleBack: () => void;
}

export const BackofficeTabButton = ({
  title,
  handleBack,
}: BackofficeTabButtonProps) => {
  const router = useRouter();
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  const handleBackHome = () => {
    router.push("/backoffice");
  };
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 1.5,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            // minHeight: "40px",
          }}
        >
          <IconButton onClick={handleBack} size="small">
            <ArrowBackIosNewIcon
              sx={{ fontSize: "16px", color: dark ? "#fff" : "#191919" }}
            />
          </IconButton>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 500,
              fontSize: { xs: "16px", sm: "20px" },
              color: dark ? "#fff" : "#191919",
            }}
          >
            {/* {title} */}
            Back
          </Typography>
        </Box>
        {title !== "P/L Report" && (
          <Box
            sx={{ display: "flex", alignItems: "center", gap: "4px" }}
            onClick={handleBackHome}
          >
            <Image
              src="/stoxkartlogo.png"
              alt="logo"
              height={100}
              width={100}
              style={{ height: "27px", width: "auto" }}
            />
            <Typography
              variant="body1"
              sx={{ fontWeight: 500, color: "#191919", fontSize: "16px" }}
            >
              Home
            </Typography>
          </Box>
        )}
      </Box>
      <Divider
        sx={{
          mb: 2,
        }}
      />
    </>
  );
};
