import { TabContext, TabList } from "@mui/lab";
import {
  Box,
  BoxProps,
  Container,
  Tab,
  List,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
  ListItemIcon,
} from "@mui/material";
import { useRouter } from "next/router";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Image from "next/image";

export const BackofficeTabs = ({ sx, ...rest }: BoxProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const router = useRouter();
  const tab = router.query.tab as string;

  const tabs = [
    { value: "clientLedger", label: "Client Ledger" },
    { value: "pnlReport", label: "P/L Report" },
    { value: "taxReport", label: "Tax Report" },
    // { value: "stcgLtcgReport", label: "STCG/LTCG Report" },
    { value: "tradeConfirmation", label: "Trade Confirmation" },
  ];

  const changeTab = (value: string) => {
    router.replace({
      pathname: router.pathname,
      query: { tab: value },
    });
  };

  // MOBILE MENU (no tab selected)
  if (isMobile && !tab) {
    return (
      <Container sx={{ mt: 1.5 }}>
        <List sx={{ p: 0 }}>
          {tabs.map((t) => (
            <ListItemButton
              key={t.value}
              onClick={() => changeTab(t.value)}
              sx={{
                backgroundColor: "#F7F7F7",
                mb: 2,
                color: "#000",
                borderRadius: 2,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <ListItemText
                primaryTypographyProps={{
                  sx: {
                    fontSize: "16px",
                  },
                }}
                primary={t.label}
              />
              <ListItemIcon sx={{ minWidth: "auto", color: "#707070" }}>
                <KeyboardArrowRightIcon />
              </ListItemIcon>
            </ListItemButton>
          ))}
        </List>
      </Container>
    );
  }

  // DESKTOP TABS
  if (!isMobile) {
    return (
      <TabContext value={tab}>
        <Box
          sx={{
            borderBottom: "1px solid",
            borderColor: "divider",
            position: "sticky",
            left: 0,
            top: 0,
            bgcolor: "background.default",
            zIndex: "modal",
            ...sx,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          {...rest}
        >
          <Container>
            <TabList
              sx={{ borderBottom: "none" }}
              onChange={(_, value) => changeTab(value)}
            >
              {tabs.map((t) => (
                <Tab key={t.value} value={t.value} label={t.label} />
              ))}
            </TabList>
          </Container>
          <Image
            src="/stoxkartlogo.png"
            alt="logo"
            height={100}
            width={100}
            style={{ height: "35px", width: "auto", paddingRight: "12px" }}
          />
        </Box>
      </TabContext>
    );
  }

  return null;
};
