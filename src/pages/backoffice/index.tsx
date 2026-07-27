import { TabContext, TabPanel } from "@mui/lab";
import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { AuthGuard } from "components/auth/AuthGuard";
import { BackofficeTabs } from "components/backoffice/BackofficeTabs";
// import { BillHistory } from "components/backoffice/bill/BillHistory";
// import { MyHoldings } from "components/backoffice/holdings/MyHoldings";
// import { ClientLedger } from "components/backoffice/ledger/ClientLedger";
// import { Outstanding } from "components/backoffice/outstanding/Outstanding";
// import { PLReport } from "components/backoffice/pnl/PLReport";
// import { PAndLMobile } from "components/backoffice/pnl/pnl-new/pnl-mobile/PAndLMobile";
import { PnLWeb } from "components/backoffice/pnl/pnl-new/pnl-web/PnLWeb";
import { STCGLTCGReport } from "components/backoffice/stcgltcg/STCGLTCGReport";
import { TaxReportMobile } from "components/backoffice/tax-report/tax-report-mobile/TaxReportMobile";
import { TaxReportWeb } from "components/backoffice/tax-report/tax-report-web/TaxReportWeb";
import LedgerListMv from "components/backoffice/ledger/LedgerListMv";
import { LedgerListWeb } from "components/backoffice/ledger/LedgerListWeb";
import { TradeConfirmation } from "components/backoffice/trade/TradeConfirmation";
import { useRouter } from "next/router";
import { PAndLMobileNew } from "components/backoffice/pnl/pnl-new/pnl-mobile/PAndLMobileNew";
import Image from "next/image";
import { ClearTax } from "components/backoffice/clear-tax/ClearTax";

export default function BackOfficePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const router = useRouter();
  const tab = isMobile
    ? (router.query.tab as string) || ""
    : (router.query.tab as string) || "clientLedger";

  return (
    <AuthGuard>
      {!tab && isMobile && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "end",
            alignItems: "center",
            gap: "6px",
            px: 2,
            py: "14px",
          }}
        >
          <Image
            src="/stoxkartlogo.png"
            alt="logo"
            height={100}
            width={100}
            style={{
              height: "27px",
              width: "auto",
            }}
          />
          <Typography
            variant="body1"
            sx={{ fontWeight: 500, color: "#191919", fontSize: "16px" }}
          >
            Home
          </Typography>
        </Box>
      )}
      <BackofficeTabs />
      {tab && (
        <TabContext value={tab}>
          <Container sx={{ my: isMobile ? 0 : 2, px: isMobile ? 0 : 2 }}>
            <TabPanel value="clientLedger">
              {/* <ClientLedger /> */}
              <Box sx={{ display: { xs: "block", sm: "none" } }}>
                {isMobile && <LedgerListMv />}
              </Box>
              <Box sx={{ display: { xs: "none", sm: "block" } }}>
                {!isMobile && <LedgerListWeb />}
              </Box>
            </TabPanel>
            <TabPanel value="pnlReport">
              {isMobile ? <PAndLMobileNew /> : <PnLWeb />}
            </TabPanel>
            <TabPanel value="taxReport">
              {isMobile ? <TaxReportMobile /> : <TaxReportWeb />}
            </TabPanel>
            <TabPanel value="tradeConfirmation">
              <TradeConfirmation />
            </TabPanel>
            <TabPanel value="clearTax">
              <ClearTax />
            </TabPanel>
            {/* <TabPanel value="stcgLtcgReport">
              <STCGLTCGReport />
            </TabPanel> */}
            {/* <TabPanel value="myHoldings">
              <MyHoldings />
            </TabPanel> */}
            {/* <TabPanel value="outstandingPosition">
            <Outstanding />
            </TabPanel> */}
            {/* <TabPanel value="pnlReport">
            <PLReport />
            </TabPanel> */}
            {/* <TabPanel value="billHistory">
            <BillHistory />
            </TabPanel> */}
          </Container>
        </TabContext>
      )}
    </AuthGuard>
  );
}
