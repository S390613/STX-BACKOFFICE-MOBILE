import React, { useState } from "react";
import {
  Box,
  Typography,
  Menu,
  MenuItem,
  Radio,
  ListItemIcon,
  ListItemText,
  Button,
  useTheme,
} from "@mui/material";
import DatePicker from "components/StyledDateRangePicker";
import { useSegment } from "contexts/GlobalState";

const options = [
  { key: "1", label: "Normal Ledger" },
  { key: "2", label: "MTF Ledger" },
];

const DropdownWithRadioOptionsMv = ({
  selected,
  setSelected,
  dateRange,
  setDateRange,
}: {
  selected: any;
  setSelected: (val: any) => void;
  dateRange: any;
  setDateRange: (val: any) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const selectedValue =
    options.find((opt) => opt.key === selected.Selected)?.label ||
    options[0].label;

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const theme = useTheme();
  const handleClose = () => setAnchorEl(null);

  const { setShowSegment, setHideEmailPdf } = useSegment();

  const handleSelect = (optionLabel: string) => {
    const option = options.find((opt) => opt.label === optionLabel);
    if (option) {
      setSelected({ Selected: option.key });
      if (option.label === "MTF Ledger") setShowSegment(false);
      else setShowSegment(true);

      if (option.label === "Combined Ledger") setHideEmailPdf(false);
      else setHideEmailPdf(true);
    }
    handleClose();
  };

  return (
    <Box display="flex" alignItems="flex-end" gap={2} width="100%">
      {/* Dropdown */}
      <Box sx={{ position: "relative", flex: 1 }}>
        <Typography
          variant="caption"
          sx={{
            position: "absolute",
            top: -8,
            left: 12,
            backgroundColor: `${
              theme.palette.mode == "dark" ? "none" : "#ffffff"
            }`,
            paddingX: "4px",
            fontSize: "12px",
            color: `${theme.palette.mode == "dark" ? "#ABABAB" : "#6B6F8C"}`,
            zIndex: 1,
            fontFamily: "Roboto",
            fontWeight: "400",
          }}
        >
          Report Type
        </Typography>
        <Button
          variant="outlined"
          fullWidth
          onClick={handleOpen}
          endIcon={
            !anchorEl ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="8"
                viewBox="0 0 12 8"
                fill="none"
              >
                <path
                  d="M11.0193 0.625L12 1.6289L6.65505 7.09687C6.56941 7.18501 6.46756 7.25496 6.35538 7.30269C6.2432 7.35043 6.12289 7.375 6.00139 7.375C5.87988 7.375 5.75958 7.35043 5.6474 7.30269C5.53521 7.25496 5.43337 7.18501 5.34773 7.09687L0 1.6289L0.980725 0.625946L6 5.75803L11.0193 0.625Z"
                  fill="#707070"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="8"
                viewBox="0 0 12 8"
                fill="none"
              >
                <path
                  d="M0.9807 7.37405L0 6.3711L5.34495 0.903125C5.43059 0.814987 5.53244 0.745036 5.64462 0.697308C5.7568 0.649579 5.87711 0.625 5.99861 0.625C6.12012 0.625 6.24042 0.649579 6.3526 0.697308C6.46479 0.745036 6.56663 0.814987 6.65227 0.903125L12 6.3711L11.0193 7.37405L6 2.24197L0.9807 7.37405Z"
                  fill="#707070"
                />
              </svg>
            )
          }
          sx={{
            justifyContent: "space-between",
            borderRadius: "8px",
            textTransform: "none",
            color: `${theme.palette.mode == "dark" ? "#EEEEEE" : "#424242"}`,
            fontWeight: 500,
            fontSize: "14px",
            padding: "6px 12px",
            borderColor: `${
              theme.palette.mode == "dark" ? "#1B1B2A" : "#CCD0DE"
            }`,
            backgroundColor: `${
              theme.palette.mode == "dark" ? "#232337" : "#FFF"
            }`,
            fontFamily: "Roboto",
            height: 54,
          }}
        >
          {selectedValue}
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          slotProps={{
            paper: {
              sx: {
                width: anchorEl?.offsetWidth,
                borderRadius: 2,
                mt: 1,
                boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
                borderColor: `${
                  theme.palette.mode == "dark" ? "#494958" : "#CCD0DE"
                }`,
              },
            },
          }}
        >
          {options.map((option) => (
            <MenuItem
              key={option.key}
              onClick={() => handleSelect(option.label)}
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "16px",
                borderRadius: "8px",
                fontFamily: "Roboto",
                fontStyle: "normal",
                fontWeight: 400,
                color: `${
                  theme.palette.mode == "dark" ? "#ABABAB" : "#424242"
                }`,
              }}
            >
              <ListItemIcon>
                <Radio
                  checked={selectedValue === option.label}
                  size="small"
                  sx={{
                    color:
                      theme.palette.mode === "dark" ? "#FFFFFF" : "#3F4599",
                    "&.Mui-checked": {
                      color:
                        theme.palette.mode === "dark" ? "#FFFFFF" : "#3F4599",
                    },
                  }}
                />
              </ListItemIcon>
              <ListItemText primary={option.label} />
            </MenuItem>
          ))}
        </Menu>
      </Box>

      {/* Date Picker */}
      <Box>
        <DatePicker
          prefix="Date Range"
          dateRange={dateRange}
          setDateRange={setDateRange}
        />
      </Box>
    </Box>
  );
};

export default DropdownWithRadioOptionsMv;
