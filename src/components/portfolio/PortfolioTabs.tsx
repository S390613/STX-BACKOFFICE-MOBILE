import { TabContext, TabList } from '@mui/lab';
import { Box, Container, Tab } from '@mui/material';
import { InfoButton } from 'components/portfolio/InfoButton';
import { useRouter } from 'next/router';
import { WithSMC } from 'types';

export const PortfolioTabs = () => {
  const router = useRouter();
  const tab: WithSMC = (router.query.tab as WithSMC) || WithSMC.ALL;

  return (
    <TabContext value={tab}>
      <Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <TabList
            sx={{ borderBottom: 'none' }}
            onChange={(_, tab) =>
              router.replace({
                pathname: router.pathname,
                query: { ...router.query, tab },
              })
            }
          >
            <Tab label='All' value={WithSMC.ALL} />
            <Tab label='SMC' value={WithSMC.SMC} />
            <Tab label='NON - SMC' value={WithSMC.NON_SMC} />
          </TabList>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'end',
            }}
          >
            <InfoButton />
          </Box>
        </Container>
      </Box>
    </TabContext>
  );
};
