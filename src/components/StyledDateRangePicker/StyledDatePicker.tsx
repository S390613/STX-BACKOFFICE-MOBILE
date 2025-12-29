import { CalendarToday } from '@mui/icons-material';
import { InputAdornment, TextField } from '@mui/material';
import { DatePicker, DatePickerProps } from '@mui/x-date-pickers';
import { SxProps, Theme, useTheme } from '@mui/material';

const MyCustomIcon = () => (
    <img src={`/ledger/calender.svg`} style={{
        width: '24px',
        height: '24px',
    }} />
);
export const StyledDatePicker: <TDate>(
    props: DatePickerProps<TDate> & { placement?: 'bottom-start' | 'top-start' | 'top-end' | 'bottom-end' } & React.RefAttributes<HTMLDivElement>
) => JSX.Element = (props) => {
    const theme = useTheme();

    // Create unique slotProps for each instance
    const popperSx: SxProps<Theme> = {
        '.MuiPaper-root': { // border styling
            overflow: 'hidden',
            width: '310px',
            margin: 0,
            borderRadius: "12px",
            background: "#20222C",
            boxShadow: "0px 0px 7px 0px rgba(0, 0, 0, 0.19)",
            backgroundColor: theme.palette.mode === "light" ? "white" : "#20222C",
            border: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
        },
        '&::before': {
            content: '""',
            display: 'block',
            position: 'absolute',
            bottom: "-10px",
            borderBottom: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
            borderLeft: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
            background: theme.palette.mode === "light" ? "white" : "#20222C",
            transform: "rotate(-45deg)",
            height: "20px",
            width: "20px",
            zIndex: 1,
            ...props.placement === 'top-start' ? {
                left: "15px",
            } : {
                right: "15px",

            }
        },
        '& .MuiButtonBase-root-MuiPickersDay-root': {
            borderRadius: '4px'
        }
    };

    return (
        <DatePicker
            sx={{
                width: '100%',
                '& .MuiInputBase-root': {
                    paddingRight: '0px !important',
                },
                '& .MuiOutlinedInput-notchedOutline': {
                    border: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
                    borderRadius: '4px',
                },
                '& .MuiIconButton-root': {
                    marginRight: '0px !important',
                    padding: '4px', 
                },
                '& .MuiInputAdornment-root': {
                    marginRight: '0px !important',
                },
                '& .MuiSvgIcon-root': {
                    marginLeft: '4px',
                    marginRight: '4px',
                },
            }}
            slotProps={{
                field: {
                    InputProps: {
                        endAdornment: (
                            <InputAdornment position='start'>
                                <TextField
                                    placeholder="Select Date" // Put placeholder here
                                    variant="outlined"
                                    size="small"
                                    fullWidth
                                />
                                <CalendarToday fontSize='small' />
                            </InputAdornment>
                        ),
                    }
                },
                popper: {
                    placement: props.placement, // 👈 Top left placement
                    modifiers: [
                        {
                            name: 'offset',
                            options: {
                                offset: [0, 15], // Push calendar down to make room for arrow
                            },
                        },
                    ],
                    sx: popperSx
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