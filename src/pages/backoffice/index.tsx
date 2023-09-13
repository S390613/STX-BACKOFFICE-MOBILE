import { TabContext, TabPanel } from '@mui/lab';
import { Container } from '@mui/material';
import { AuthGuard } from 'components/auth/AuthGuard';
import { BackofficeTabs } from 'components/backoffice/BackofficeTabs';
import { BillHistory } from 'components/backoffice/bill/BillHistory';
import { MyHoldings } from 'components/backoffice/holdings/MyHoldings';
import { ClientLedger } from 'components/backoffice/ledger/ClientLedger';
import { Outstanding } from 'components/backoffice/outstanding/Outstanding';
import { PLReport } from 'components/backoffice/pnl/PLReport';
import { STCGLTCGReport } from 'components/backoffice/stcgltcg/STCGLTCGReport';
import { TradeConfirmation } from 'components/backoffice/trade/TradeConfirmation';
import { useRouter } from 'next/router';

export default function BackOfficePage() {
  const router = useRouter();
  const tab = (router.query.tab as string) || 'clientLedger';

  return (
    <AuthGuard>
      <BackofficeTabs />
      <TabContext value={tab}>
        <Container sx={{ my: 2 }}>
          <TabPanel value='clientLedger'>
            <ClientLedger />
          </TabPanel>
          <TabPanel value='myHoldings'>
            <MyHoldings />
          </TabPanel>
          <TabPanel value='outstandingPosition'>
            <Outstanding />
          </TabPanel>
          <TabPanel value='tradeConfirmation'>
            <TradeConfirmation />
          </TabPanel>
          <TabPanel value='stcgLtcgReport'>
            <STCGLTCGReport />
          </TabPanel>
          <TabPanel value='pnlReport'>
            <PLReport />
          </TabPanel>
          <TabPanel value='billHistory'>
            <BillHistory />
          </TabPanel>
        </Container>
      </TabContext>
    </AuthGuard>
  );
}
