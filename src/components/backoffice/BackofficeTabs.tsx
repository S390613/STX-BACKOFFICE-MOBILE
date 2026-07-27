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
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Image from "next/image";
import { ClearTax } from "./clear-tax/ClearTax";

export const BackofficeTabs = ({ sx, ...rest }: BoxProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const router = useRouter();
  const tab = router.query.tab as string;

  const tabs = [
    {
      value: "clientLedger",
      label: "Client Ledger",
      image: "/landing-page/client-ledger.svg",
    },
    {
      value: "pnlReport",
      label: "P/L Report",
      image: "/landing-page/pnl-report.svg",
    },
    {
      value: "taxReport",
      label: "Tax Report",
      image: "/landing-page/tax-report.svg",
    },
    {
      value: "tradeConfirmation",
      label: "Trade Confirmation",
      image: "/landing-page/trade-confirmation.svg",
    },
    {
      value: "mutualfunds",
      label: "Mutual Fund Reports",
      image: "/landing-page/mutual-funds.svg",
    },
  ];

  const webTabs = [...tabs, { value: "clearTax", label: "ClearTax" }];

  const changeTab = (value: string) => {
    router.replace({
      pathname: router.pathname,
      query: { tab: value },
    });
  };

  // MOBILE MENU (no tab selected)
  if (isMobile && !tab) {
    return (
      <Container
        sx={{ p: 2, background: "#F6F6F6", height: "calc(100vh - 51px)" }}
      >
        <List sx={{ p: 0 }}>
          {tabs.map((t) => (
            <ListItemButton
              key={t.value}
              onClick={() => changeTab(t.value)}
              sx={{
                backgroundColor: "#fff",
                mb: 1.5,
                color: "#000",
                borderRadius: "10px",
                display: "flex",
                justifyContent: "space-between",
                border: "1px solid #EDF1FE",
                py: 2,
                px: 1.5,
              }}
            >
              <Box
                sx={{
                  background: "#fff",
                  borderRadius: "16px",
                  boxShadow: "0px 9px 24px #AAAAAA40",
                  p: "7px",
                  mr: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={t?.image || "/landing-page/client-ledger.svg"}
                  alt="logo"
                  height={32}
                  width={32}
                  style={{ height: "32px", width: "32px" }}
                />
              </Box>
              <ListItemText
                primaryTypographyProps={{
                  sx: {
                    fontSize: "16px",
                    color: "#191919",
                    fontWeight: 500,
                  },
                }}
                primary={t.label}
              />
              <ListItemIcon sx={{ minWidth: "auto", color: "#424242" }}>
                <ArrowForwardIosIcon sx={{ fontSize: "20px" }} />
              </ListItemIcon>
            </ListItemButton>
          ))}
          <ClearTax />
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
              {webTabs.map((t) =>
                t.value === "clearTax" ? (
                  <Tab
                    key={t.value}
                    value={t.value}
                    label={
                      <Box sx={{ position: "relative", mr: 2.5 }}>
                        {t.label}
                        <Image
                          src="https://www.stoxkart.com/New.gif"
                          alt="New"
                          width={50}
                          height={50}
                          style={{
                            position: "absolute",
                            top: "-20px",
                            right: "-25px",
                            width: "35px",
                            height: "auto",
                          }}
                        />
                      </Box>
                    }
                  />
                ) : (
                  <Tab key={t.value} value={t.value} label={t.label} />
                ),
              )}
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
