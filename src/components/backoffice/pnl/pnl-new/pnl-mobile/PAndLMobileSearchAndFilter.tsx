import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Dialog,
  Typography,
  Button,
  Stack,
  Divider,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";

type FilterProps = {
  selectedSegment: string;
  selectedFilters: string[];
  setSelectedFilters: (val: string[]) => void;
  setSearchValue: (val: string) => void;
};

const allFilterTypes = [
  "Future",
  "Options",
  "Combined",
  "Intraday",
  "Delivery",
  "Intraday & Delivery Combined",
];

const equityFilterTypes = [
  "Intraday",
  "Delivery",
  "Intraday & Delivery Combined",
];

const otherFilterTypes = ["Future", "Options", "Combined"];

export const PAndLMobileSearchAndFilter = ({
  selectedSegment,
  selectedFilters,
  setSelectedFilters,
  setSearchValue,
}: FilterProps) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const prevInstrumentRef = useRef(selectedSegment);

  const [open, setOpen] = useState(false);
  const [tempSelected, setTempSelected] = useState<string[]>(selectedFilters);

  const isSameSelection =
    tempSelected.length === selectedFilters.length &&
    tempSelected.every((val) => selectedFilters.includes(val));

  const selectedFilterType = React.useMemo(() => {
    if (selectedSegment === "All") return allFilterTypes;
    if (selectedSegment === "equity") return equityFilterTypes;
    return otherFilterTypes;
  }, [selectedSegment]);

  const handleToggle = (type: string) => {
    setTempSelected((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const handleReset = () => {
    setSelectedFilters([]);
    setTempSelected([]);
  };

  const handleSubmit = () => {
    setSelectedFilters(tempSelected);
    setOpen(false);
  };

  const handleChange = (val: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      setSearchValue(val);
    }, 300);
  };

  useEffect(() => {
    if (prevInstrumentRef.current !== selectedSegment) {
      handleReset();
      prevInstrumentRef.current = selectedSegment;
    }
  }, [selectedSegment]);

  return (
    <>
      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TextField
          fullWidth
          placeholder="Search for company or stock"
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
        <Box
          sx={{
            ml: 1.5,
            border: "1px solid #EDF1FE",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            background: dark
              ? "#191927"
              : selectedFilters?.length > 0
                ? "#F7F7F7"
                : "#fff",
            cursor: "pointer",
          }}
        >
          <Image
            src={
              selectedFilters?.length > 0
                ? "/pnl-report/pnl-filter-icon-green.svg"
                : "/pnl-report/pnl-filter-icon.svg"
            }
            alt="filter-icon"
            height={100}
            width={100}
            style={{ height: "37px", width: "auto", padding: "8px" }}
            onClick={() => setOpen(true)}
          />
          {selectedFilters?.length > 0 && (
            <Box
              sx={{
                position: "absolute",
                top: -2,
                right: -2,
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: "#E2502F",
              }}
            />
          )}
        </Box>
      </Box>

      {/* FILTER DIALOG */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <Box sx={{ p: 1.5 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="body1"
              fontWeight={500}
              sx={{ fontSize: "16px" }}
            >
              Filter
            </Typography>

            <IconButton onClick={() => setOpen(false)}>
              <CloseIcon sx={{ color: dark ? "#fff" : "#707070" }} />
            </IconButton>
          </Box>

          <Divider sx={{ my: 1 }} />

          {/* INSTRUMENT TYPE */}
          <Typography
            variant="body1"
            sx={{
              mb: 1,
              fontSize: 16,
              fontWeight: 400,
              color: dark ? "#fff" : "#666",
            }}
          >
            Instrument Type
          </Typography>

          <Stack direction="row" flexWrap="wrap" gap={1} mb={3}>
            {selectedFilterType?.map((type) => (
              <Button
                key={type}
                variant={tempSelected.includes(type) ? "contained" : "outlined"}
                size="small"
                onClick={() => handleToggle(type)}
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  fontSize: "14px",
                  fontWeight: 400,
                  padding: "4px 16px",
                  border: tempSelected.includes(type)
                    ? "1px solid #0CA750"
                    : "1px solid #EDF1FE",
                  backgroundColor: tempSelected.includes(type)
                    ? "#0CA750"
                    : dark
                      ? "#191927"
                      : "#fff",
                  color: tempSelected.includes(type)
                    ? "#fff"
                    : dark
                      ? "#fff"
                      : "#71797E",
                  outline: "none",

                  "&:hover": {
                    backgroundColor: tempSelected.includes(type)
                      ? "#0CA750"
                      : dark
                        ? "#191927"
                        : "#f5f5f5",
                  },

                  "&:focus": {
                    backgroundColor: tempSelected.includes(type)
                      ? "#0CA750"
                      : dark
                        ? "#191927"
                        : "#fff",
                    color: tempSelected.includes(type)
                      ? "#fff"
                      : dark
                        ? "#fff"
                        : "#71797E",
                    outline: "none",
                  },
                }}
              >
                {type}
              </Button>
            ))}
          </Stack>

          {/* ACTION BUTTONS */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
            }}
          >
            <Button
              fullWidth
              variant="outlined"
              onClick={handleReset}
              sx={{
                backgroundColor: "#EFEFEF",
                border: "1px solid #EFEFEF",
                textTransform: "none",
                borderRadius: 2,
                color: "#0CA750",
                "&:focus": {
                  backgroundColor: "#EFEFEF",
                  border: "1px solid #EFEFEF",
                },
              }}
            >
              Reset
            </Button>

            <Button
              fullWidth
              variant="contained"
              onClick={handleSubmit}
              disabled={isSameSelection}
              sx={{
                backgroundColor: "#0CA750",
                textTransform: "none",
                borderRadius: 2,
                "&:disabled": {
                  background: "#0CA75080",
                  color: "#fff",
                },
              }}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </Dialog>
    </>
  );
};
