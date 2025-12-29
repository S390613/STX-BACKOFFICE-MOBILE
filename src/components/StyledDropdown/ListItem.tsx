import { Typography, useTheme } from "@mui/material";
import { Box } from "@mui/material";
import { Radio } from "@mui/material";
import CheckedRadio from "./CheckedRadio";
import UnCheckedRadio from "./UnCheckedRadio";

const ListItem = ({
  isChecked,
  label,
}: {
  isChecked: boolean;
  label: string;
}) => {
  const theme = useTheme();

  const isLightTheme = theme.palette.mode === "light";

  return (
    <>
      <Radio
        icon={
          <Box
            sx={{
              display: "flex",
              color: isLightTheme ? theme.palette.primary.main : "white",
            }}
          >
            <UnCheckedRadio />
          </Box>
        }
        checkedIcon={
          <Box
            sx={{
              display: "flex",
              color: isLightTheme ? theme.palette.primary.main : "white",
            }}
          >
            <CheckedRadio />
          </Box>
        }
        checked={isChecked}
        sx={{
          padding: 0,
          mr: "12px",
          "&::hover": {
            background: "none",
          },
        }}
      />
      <Typography
        fontFamily={"Roboto"}
        color={"text.primary"}
        fontSize={16}
        fontWeight={400}
        textTransform={"capitalize"}
      >
        {label}
      </Typography>
    </>
  );
};

export default ListItem;
