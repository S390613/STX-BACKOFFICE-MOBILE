import { TabContext, TabPanel } from '@mui/lab';
import { Box, Container, Fab, Tab } from '@mui/material';
import { StyledTabs } from 'components/StyledTabs';
import { AuthGuard } from 'components/auth/AuthGuard';
import { AddTransaction } from 'components/portfolio/AddTransaction';
import { PortfolioSummary } from 'components/portfolio/PortfolioSummary';
import { PortfolioTabs } from 'components/portfolio/PortfolioTabs';
import { Analysis } from 'components/portfolio/analysis/Analysis';
import { PortfolioHeatmap } from 'components/portfolio/heatmap/Heatmap';
import { PortfolioVsHolding } from 'components/portfolio/holddiff/PortfolioVsHolding';
import { Overview } from 'components/portfolio/overview/Overview';
import { useRouter } from 'next/router';
import React from 'react';
import { WithSMC } from 'types';
import { ActionType } from 'types/portfolio';

export default function PortfolioPage() {
  const router = useRouter();
  const [open, setOpen] = React.useState<boolean>(false);

  const tab: WithSMC = (router.query.tab as WithSMC) || WithSMC.ALL;
  const category = (router.query.category as string) || 'overview';

  return (
    // <AuthGuard>
      <Box height='100%'>
        <PortfolioTabs />
        <Container sx={{ my: 2 }}>
          <PortfolioSummary type={tab} />
          <TabContext value={category}>
            <StyledTabs
              sx={{ my: 2 }}
              onChange={(_, category) =>
                router.replace({
                  pathname: router.pathname,
                  query: { ...router.query, category },
                })
              }
            >
              <Tab label='Overview' value='overview' />
              <Tab label='Analysis' value='analysis' />
              <Tab label='Heat Map' value='heatMap' />
              <Tab label='Portfolio vs Hold.' value='portVsHold' />
            </StyledTabs>
            <TabPanel value='overview'>
              <Overview type={tab} />
            </TabPanel>
            <TabPanel value='analysis'>
              <Analysis type={tab} />
            </TabPanel>
            <TabPanel value='heatMap'>
              <PortfolioHeatmap type={tab} />
            </TabPanel>
            <TabPanel value='portVsHold'>
              <PortfolioVsHolding type={tab} />
            </TabPanel>
          </TabContext>
        </Container>
        {tab !== WithSMC.SMC && (
          <Fab
            color='primary'
            onClick={() => setOpen(true)}
            sx={{
              position: 'fixed',
              whiteSpace: 'nowrap',
              width: 'auto',
              bottom: 16,
              right: 16,
              height: 40,
              borderRadius: 24,
              fontSize: 12,
              px: 2,
              boxShadow: 1,
            }}
          >
            + Add Trxn
          </Fab>
        )}
        <AddTransaction
          open={open}
          onClose={() => setOpen(false)}
          action={ActionType.Add}
        />
      </Box>
    // </AuthGuard>
  );
}
