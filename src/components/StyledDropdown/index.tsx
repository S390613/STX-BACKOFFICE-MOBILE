import { useState } from "react";
import {
    Backdrop,
    FormControl,
    MenuItem,
    Select,
    SelectChangeEvent,
    styled,
    useTheme,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import ListItem from "./ListItem";

// Custom styled components
const StyledFormControl = styled(FormControl)(({ theme }) => ({
    minWidth: 210,
    "& .MuiOutlinedInput-root": {
        borderRadius: 8,
        backgroundColor: theme.palette.mode === "light" ? "white" : "#232337",
        // boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.05)",
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.mode === "light" ? "#E2E6EE" : "#606978",
            borderWidth: "1px",
        },

        "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.mode === "light" ? "#E2E6EE" : "#606978",
        },
        "& .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.mode === "light" ? "#E2E6EE" : "#606978",
        }
    },
    "& .MuiOutlinedInput-input.MuiSelect-select": {
        padding: "12px 16px",
        display: "flex",
        alignItems: "flex-start",
        height: "auto",
    },
    "&.MuiModal-root.MuiPopover-root.MuiMenu-root .MuiPaper-root": {
        boxShadow: '0px 0px 0px 0px'
    }
}));

const LightText = styled("span")(({ theme }) => ({
    color: theme.palette.mode === "light" ? "#6B6F8C" : "#ABABAB",
    fontWeight: 400,
    fontSize: "14px",
    fontFamily: "Roboto",
    letterSpacing: "0.25px",
    lineHeight: "22px"
}));

const BoldText = styled("span")(({ theme }) => ({
    color: theme.palette.mode === "light" ? "#424242" : "#EEE",
    fontWeight: 500,
    fontSize: "16px",
    fontFamily: "Roboto",
    letterSpacing: "0.24px",
    lineHeight: "24px"
}));

export const Pointy = styled("div")(({ theme }) => ({
    position: "absolute",
    top: "-10px",
    right: "15px",
    height: "20px",
    width: "20px",
    backgroundColor: theme.palette.mode === "light" ? "white" : "#20222C",
    borderTop: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
    borderLeft: `${theme.palette.mode === "light" ? "#E2E6EE" : "#606978"} solid 1px`,
    transform: "rotate(45deg)",
}));

interface Props<T> {
    value: string;
    options: T[];
    defaultValue?: string;
    onChange: (value: string) => void;
    labelKey?: keyof T;
    valueKey?: keyof T;
    prefix?: string;
}

const CustomBackdrop = styled(Backdrop)({
    zIndex: 1399, // Ensure it appears above everything else
    backgroundColor: "rgba(0, 0, 0, 0.66)",
});

const Dropdown = <T,>({
    value,
    options,
    defaultValue,
    onChange,
    prefix = "",
    labelKey = "label" as keyof T,
    valueKey = "value" as keyof T,
}: Props<T>) => {
    const theme = useTheme();

    const [menuOpen, setMenuOpen] = useState<boolean>(false); // Track dropdown state

    const handleChange = (event: SelectChangeEvent<string>): void => {
        const newValue = event.target.value;
        onChange(newValue);
    };

    const selectedOption = options.find((option) => option[valueKey] === value);

    const selectedLabel = selectedOption ? selectedOption[labelKey] as string : "";

    const isLightTheme = theme.palette.mode === "light";

    return (
        <>
            {/* Backdrop for overlay effect */}
            <CustomBackdrop
                open={menuOpen}
                onClick={() => {
                    setMenuOpen(false);
                }}
            />
            <StyledFormControl>
                <Select
                    defaultValue={defaultValue}
                    value={value ?? ""}
                    onChange={handleChange}
                    displayEmpty
                    onOpen={() => setMenuOpen(true)}
                    onClose={() => setMenuOpen(false)}
                    sx={{
                        zIndex: menuOpen ? "snackbar" : 0,
                        ".MuiModal-root.MuiPopover-root.MuiMenu-root .MuiPaper-root": {
                            boxShadow: 'none'
                        }
                    }}
                    IconComponent={(props) => (
                        <ExpandMoreIcon {...props} style={{ marginRight: 7, color: "#6B7280" }} />
                    )}
                    renderValue={() => (
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                                gap: "10px",
                            }}
                        >
                            {/* @ts-ignore */}
                            <LightText style={{ textBox: "trim-both cap alphabetic" }}>{prefix}</LightText>
                            <BoldText
                                style={{
                                    // @ts-ignore
                                    textBox: "trim-both cap alphabetic",
                                }}
                            >
                                {selectedLabel as string}
                            </BoldText>
                        </div>
                    )}

                    MenuProps={{
                        disablePortal: true,
                        PaperProps: {
                            sx: {
                                marginTop: "14px",
                                overflow: "unset",
                                backgroundColor: isLightTheme ? "white" : "#20222C",
                                borderColor: isLightTheme ? "#E2E6EE" : "#606978",
                                color: "white"
                            },
                        }
                    }}
                >
                    {options.map((option, i) => (
                        <MenuItem
                            key={String(option[valueKey])}
                            value={String(option[valueKey])}
                            sx={{
                                padding:
                                    i === 0
                                        ? "14px 14px 7px 14px"
                                        : options.length - 1 === i
                                            ? "7px 14px 14px 14px"
                                            : "7px 14px",
                                "&.Mui-selected": {
                                    backgroundColor: "transparent !important",
                                },
                                "&.MuiMenuItem-root": {
                                    background: "none",
                                },
                                "&.Mui-selected:hover": {
                                    backgroundColor: "transparent !important",
                                },
                                "&.MuiMenuItem-root.Mui-selected::after": {
                                    display: 'none'
                                },
                            }}
                        >
                            <ListItem isChecked={value === option[valueKey]} label={option[labelKey] as string} />
                        </MenuItem>
                    ))}
                    <Pointy />
                </Select>
            </StyledFormControl>
        </>
    );
};

export default Dropdown;