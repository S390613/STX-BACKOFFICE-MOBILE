import { CalendarToday } from "@mui/icons-material";
import { InputAdornment, TextField } from "@mui/material";
import { DatePicker, DatePickerProps } from "@mui/x-date-pickers";
import { SxProps, Theme, useTheme } from "@mui/material";

const MyCustomIcon = () => (
  <img
    src={`/ledger/calender.svg`}
    style={{
      width: "24px",
      height: "24px",
    }}
  />
);
export const StyledDatePicker: <TDate>(
  props: DatePickerProps<TDate> & {
    placement?: "bottom-start" | "top-start" | "top-end" | "bottom-end";
  } & React.RefAttributes<HTMLDivElement>,
) => JSX.Element = (props) => {
  const theme = useTheme();

  // Popup opens above the field for 'top-*' placements (arrow sits on the
  // popper's bottom edge, pointing down to the field) and below the field
  // for 'bottom-*' placements (arrow sits on the top edge, pointing up).
  const isTopPlacement =
    props.placement === "top-start" || props.placement === "top-end";
  const isStartPlacement =
    props.placement === "top-start" || props.placement === "bottom-start";
  const borderColor = theme.palette.mode === "light" ? "#E2E6EE" : "#606978";
  const popperBg = theme.palette.mode === "light" ? "white" : "#20222C";

  // Create unique slotProps for each instance
  const popperSx: SxProps<Theme> = {
    ".MuiPaper-root": {
      // border styling
      overflow: "hidden",
      width: "310px",
      margin: 0,
      borderRadius: "12px",
      background: "#20222C",
      boxShadow: "0px 0px 7px 0px rgba(0, 0, 0, 0.19)",
      backgroundColor: popperBg,
      border: `${borderColor} solid 1px`,
    },
    "&::before": {
      content: '""',
      display: "block",
      position: "absolute",
      background: popperBg,
      height: "20px",
      width: "20px",
      zIndex: 1,
      ...(isTopPlacement
        ? {
            bottom: "-10px",
            borderBottom: `${borderColor} solid 1px`,
            borderLeft: `${borderColor} solid 1px`,
            transform: "rotate(-45deg)",
          }
        : {
            top: "-10px",
            borderTop: `${borderColor} solid 1px`,
            borderLeft: `${borderColor} solid 1px`,
            transform: "rotate(45deg)",
          }),
      ...(isStartPlacement
        ? {
            left: "15px",
          }
        : {
            right: "15px",
          }),
    },
    "& .MuiButtonBase-root-MuiPickersDay-root": {
      borderRadius: "4px",
    },
  };

  return (
    <DatePicker
      sx={{
        width: "100%",
        "& .MuiInputBase-root": {
          paddingRight: "0px !important",
        },
        "& .MuiOutlinedInput-notchedOutline": {
          border: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
          borderRadius: "4px",
        },
        "& .MuiIconButton-root": {
          marginRight: "0px !important",
          padding: "4px",
        },
        "& .MuiInputAdornment-root": {
          marginRight: "0px !important",
        },
        "& .MuiSvgIcon-root": {
          marginLeft: "4px",
          marginRight: "4px",
        },
      }}
      slotProps={{
        field: {
          InputProps: {
            endAdornment: (
              <InputAdornment position="start">
                <TextField
                  placeholder="Select Date" // Put placeholder here
                  variant="outlined"
                  size="small"
                  fullWidth
                />
                <CalendarToday fontSize="small" />
              </InputAdornment>
            ),
          },
        },
        popper: {
          placement: props.placement, // 👈 Top left placement
          modifiers: [
            {
              name: "offset",
              options: {
                offset: [0, 15], // Push calendar down to make room for arrow
              },
            },
          ],
          sx: popperSx,
        },
      }}
      slots={{
        openPickerIcon: MyCustomIcon,
      }}
      // disableFuture={true}
      {...props}
    />
  );
};
