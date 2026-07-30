import { useRef } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Image from "next/image";

type SearchAndDownloadProps = {
  setSearchValue: (val: string) => void;
  onDownload: () => void;
  loadingDownload: boolean;
  downloadDisabled?: boolean;
};

export const PAndLMobileSearchAndFilter = ({
  setSearchValue,
  onDownload,
  loadingDownload,
  downloadDisabled,
}: SearchAndDownloadProps) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (val: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      setSearchValue(val);
    }, 300);
  };

  return (
    <Box
      sx={{
        mt: 2,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      <TextField
        fullWidth
        placeholder="Search"
        size="small"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "#707070" }} />
            </InputAdornment>
          ),
        }}
        onChange={(e) => handleChange(e.target.value)}
        sx={{
          backgroundColor: dark ? "#191927" : "#fff",
          border: "1px solid #EDF1FE",
          color: "#707070",
          borderRadius: "8px",
          "& fieldset": {
            border: "none",
          },
          "& .MuiOutlinedInput-root": {
            paddingLeft: "4px",
          },

          "& .MuiInputBase-input": {
            paddingLeft: "4px",
          },

          "& .MuiInputAdornment-root": {
            marginRight: "4px",
          },
        }}
      />
      <Button
        variant="outlined"
        disabled={loadingDownload || downloadDisabled}
        onClick={onDownload}
        startIcon={
          !loadingDownload && (
            <Image
              src="/pnl-report/pnl-mobile-download-icon.svg"
              alt="download-icon"
              height={20}
              width={20}
              style={{ height: "15px", width: "auto" }}
            />
          )
        }
        sx={{
          flexShrink: 0,
          whiteSpace: "nowrap",
          border: "1px solid #0CA750",
          color: "#0CA750",
          fontSize: "12px",
          borderRadius: 2,
          fontWeight: 400,
          textTransform: "none",
          minHeight: "40px",
          px: 2,
          "&.Mui-disabled": {
            border: "1px solid #0CA75080",
            color: "#0CA75080",
          },
        }}
      >
        {loadingDownload ? (
          <CircularProgress size="18px" sx={{ color: "#0CA750" }} />
        ) : (
          "Download Report"
        )}
      </Button>
    </Box>
  );
};
