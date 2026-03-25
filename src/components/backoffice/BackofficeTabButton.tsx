import { Box, Typography, IconButton, Divider, useTheme } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { useRouter } from "next/router";
import Image from "next/image";

interface BackofficeTabButtonProps {
  title: string;
}

export const BackofficeTabButton = ({ title }: BackofficeTabButtonProps) => {
  const router = useRouter();
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  const handleBack = () => {
    router.push("/backoffice");
  };
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            minHeight: "40px",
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
              fontWeight: 600,
              fontSize: { xs: "18px", sm: "20px" },
              color: dark ? "#fff" : "#191919",
            }}
          >
            {title}
          </Typography>
        </Box>
        {title !== "P/L Report" && (
          <Image
            src="/stoxkartlogo.png"
            alt="logo"
            height={100}
            width={100}
            style={{ height: "40px", width: "auto", padding: "2px" }}
          />
        )}
      </Box>
      <Divider
        sx={{
          mt: 0.5,
          mb: 1.5,
        }}
      />
    </>
  );
};
