import { DarkMode, LightMode } from "@mui/icons-material";
import { Fab } from "@mui/material";
import { useDispatch, useSelector } from "store";
import { appSlice } from "store/app.slice";

export const ThemeToggle = () => {
  const { theme } = useSelector((state) => state.app);
  const dispatch = useDispatch();

  return (
    <Fab
      color="primary"
      // size='small'
      onClick={() =>
        dispatch(
          appSlice.actions.setTheme(theme === "light" ? "dark" : "light")
        )
      }
      sx={{
        fontSize: 18,
        position: "fixed",
        left: 16,
        bottom: 16,
        zIndex: 1,
        height: "35px",
        width: "35px",
        minHeight: "35px",
      }}
    >
      {theme === "light" ? (
        <DarkMode fontSize="inherit" />
      ) : (
        <LightMode fontSize="inherit" />
      )}
    </Fab>
  );
};
