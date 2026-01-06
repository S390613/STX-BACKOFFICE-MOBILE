import { TabContext, TabPanel } from "@mui/lab";
import { Box, Container, useMediaQuery, useTheme } from "@mui/material";
import { AuthGuard } from "components/auth/AuthGuard";
import { BackofficeTabs } from "components/backoffice/BackofficeTabs";
// import { BillHistory } from "components/backoffice/bill/BillHistory";
import { MyHoldings } from "components/backoffice/holdings/MyHoldings";
// import { ClientLedger } from "components/backoffice/ledger/ClientLedger";
import LedgerListMv from "components/backoffice/ledger/LedgerListMv";
import { LedgerListWeb } from "components/backoffice/ledger/LedgerListWeb";
import { Outstanding } from "components/backoffice/outstanding/Outstanding";
import { PLReport } from "components/backoffice/pnl/PLReport";
import { STCGLTCGReport } from "components/backoffice/stcgltcg/STCGLTCGReport";
import { TradeConfirmation } from "components/backoffice/trade/TradeConfirmation";
import { useRouter } from "next/router";

export default function BackOfficePage() {
  const router = useRouter();
  const tab = (router.query.tab as string) || "clientLedger";
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <AuthGuard>
      <BackofficeTabs />
      <TabContext value={tab}>
        <Container sx={{ my: 2, px: 1 }}>
          <TabPanel value="clientLedger">
            {/* <ClientLedger /> */}
            <Box sx={{ display: { xs: "block", sm: "none" } }}>
              {isMobile && <LedgerListMv />}
            </Box>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              {!isMobile && <LedgerListWeb />}
            </Box>
          </TabPanel>
          <TabPanel value="myHoldings">
            <MyHoldings />
          </TabPanel>
          <TabPanel value="outstandingPosition">
            <Outstanding />
          </TabPanel>
          <TabPanel value="tradeConfirmation">
            <TradeConfirmation />
          </TabPanel>
          <TabPanel value="stcgLtcgReport">
            <STCGLTCGReport />
          </TabPanel>
          <TabPanel value="pnlReport">
            <PLReport />
          </TabPanel>
          {/* <TabPanel value="billHistory">
            <BillHistory />
          </TabPanel> */}
        </Container>
      </TabContext>
    </AuthGuard>
  );
}
