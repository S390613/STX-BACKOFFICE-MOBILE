import { TabContext, TabPanel } from "@mui/lab";
import { Container, useMediaQuery, useTheme } from "@mui/material";
import { AuthGuard } from "components/auth/AuthGuard";
import { BackofficeTabs } from "components/backoffice/BackofficeTabs";
import { BillHistory } from "components/backoffice/bill/BillHistory";
import { MyHoldings } from "components/backoffice/holdings/MyHoldings";
import { ClientLedger } from "components/backoffice/ledger/ClientLedger";
import { Outstanding } from "components/backoffice/outstanding/Outstanding";
import { PLReport } from "components/backoffice/pnl/PLReport";
// import { PAndLMobileReport } from "components/backoffice/pnl/pnl-new/pnl-mobile/PAndLMobileReport";
// import { PnLWebReport } from "components/backoffice/pnl/pnl-new/PnLWebReport";
import { STCGLTCGReport } from "components/backoffice/stcgltcg/STCGLTCGReport";
import { TaxReportMobile } from "components/backoffice/tax-report/tax-report-mobile/TaxReportMobile";
import { TaxReportWeb } from "components/backoffice/tax-report/tax-report-web/TaxReportWeb";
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
        <Container sx={{ my: 2, px: 2 }}>
          <TabPanel value="clientLedger">
            <ClientLedger />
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
            {/* {isMobile ? <PAndLMobileReport /> : <PnLWebReport />} */}
          </TabPanel>
          <TabPanel value="billHistory">
            <BillHistory />
          </TabPanel>
          <TabPanel value="taxReport">
            {isMobile ? <TaxReportMobile /> : <TaxReportWeb />}
          </TabPanel>
        </Container>
      </TabContext>
    </AuthGuard>
  );
}
