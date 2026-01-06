import { TabContext, TabList } from "@mui/lab";
import { Box, BoxProps, Container, Tab } from "@mui/material";
import { useRouter } from "next/router";

export const BackofficeTabs = ({ sx, ...rest }: BoxProps) => {
  const router = useRouter();
  const tab = (router.query.tab as string) || "clientLedger";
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
        }}
        {...rest}
      >
        <Container>
          <TabList
            sx={{ borderBottom: "none" }}
            onChange={(_, tab) =>
              router.replace({ pathname: router.pathname, query: { tab } })
            }
          >
            <Tab value="clientLedger" label="Client Ledger" />
            <Tab value="outstandingPosition" label="Outstanding Position" />
            <Tab value="pnlReport" label="P/L Report" />
            <Tab value="stcgLtcgReport" label="STCG/LTCG Report" />
            {/* <Tab value='billHistory' label='Bill History' /> */}
            <Tab value="tradeConfirmation" label="Trade Confirmation" />
            {/* <Tab value='myHoldings' label='My Holdings' /> */}
          </TabList>
        </Container>
      </Box>
    </TabContext>
  );
};
