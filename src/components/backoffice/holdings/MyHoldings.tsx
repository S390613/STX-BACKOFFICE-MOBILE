import { FormatListBulleted, GridView } from '@mui/icons-material';
import { Box, IconButton, Paper, Stack, Typography } from '@mui/material';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import React from 'react';
import { backofficeService } from 'services/backoffice';
import { useSelector } from 'store';
import { N } from 'utils/number';
import { HoldingCard } from './HoldingCard';

export const MyHoldings = () => {
  const { party } = useSelector((state) => state.auth);
  const { data, isLoading, isError } = backofficeService.useMyHoldingsQuery(
    {
      Party: party,
    },
    { skip: !party }
  );

  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'list'
  );

  const totalValue = data?.data?.reduce(
    (total, holding) => (total += holding.netvalue),
    0
  );

  return (
    <Stack gap={2} pb={8}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
        }}
      >
        <Typography variant='h2'>My Holdings</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton
            sx={{
              p: 1,
              borderRadius: '4px',
              ...(selectedView === 'grid' && {
                color: 'text.primary',
                backgroundColor: 'background.light',
              }),
            }}
            onClick={() => setSelectedView('grid')}
          >
            <GridView />
          </IconButton>
          <IconButton
            sx={{
              p: 1,
              borderRadius: '4px',
              ...(selectedView === 'list' && {
                color: 'text.primary',
                backgroundColor: 'background.light',
              }),
            }}
            onClick={() => setSelectedView('list')}
          >
            <FormatListBulleted />
          </IconButton>
        </Box>
      </Box>
      {isLoading ? (
        <Loading sx={{ height: 'calc(100vh - 48px)' }} />
      ) : isError ? (
        <Error sx={{ height: 'calc(100vh - 48px)' }} />
      ) : data?.data?.length === 0 ? (
        <NoData sx={{ height: 'calc(100vh - 48px)' }} />
      ) : (
        <>
          <Paper
            sx={{
              py: 3,
              px: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography>Stock Value</Typography>
            <Typography variant='h1' color='success.main'>
              {N(totalValue).format()}
            </Typography>
          </Paper>
          <Stack direction='row' flexWrap='wrap' gap={2}>
            {data?.data?.map((holding) => (
              <HoldingCard
                key={holding.Symbol}
                holding={holding}
                fullWidth={selectedView === 'list'}
              />
            ))}
          </Stack>
        </>
      )}
    </Stack>
  );
};
