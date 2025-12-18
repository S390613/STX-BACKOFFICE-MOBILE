import { CalendarToday } from "@mui/icons-material";
import { InputAdornment } from "@mui/material";
import { DatePicker, DatePickerProps } from "@mui/x-date-pickers";

export const StyledDatePicker: <TDate>(
  props: DatePickerProps<TDate> & React.RefAttributes<HTMLDivElement>
) => JSX.Element = (props) => {
  return (
    <DatePicker
      sx={{ width: "100%", "& .MuiInputBase-input": { p: 1 } }}
      slotProps={{
        field: {
          InputProps: {
            endAdornment: (
              <InputAdornment position="end">
                <CalendarToday fontSize="small" />
              </InputAdornment>
            ),
          },
        },
        popper: {
          sx: {
            zIndex: "1501 !important",
          },
        },
        dialog: {
          sx: {
            zIndex: "1501 !important",
          },
        },
      }}
      disableFuture={true}
      {...props}
    />
  );
};
