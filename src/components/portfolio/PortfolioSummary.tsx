import { Box, Paper, Skeleton, Stack, Typography } from '@mui/material';
import { useLiveSummary } from 'hooks/feed';
import { usePrefetchPortfolio } from 'hooks/portfolio';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { WithSMC } from 'types';
import { makeString } from 'utils/date';
import { N } from 'utils/number';

type Props = { type: WithSMC };

export const PortfolioSummary = ({ type }: Props) => {
  usePrefetchPortfolio();

  const { party } = useSelector((state) => state.auth);
  const { data: summaryResponse, isLoading } =
    portfolioService.usePortfolioSummaryQuery(
      {
        FromDate: makeString(new Date(2020, 3, 1)),
        ToDate: makeString(new Date()),
        Party: party,
        WithSMC: type,
      },
      { skip: !type || !party }
    );

  const data = useLiveSummary(summaryResponse, type);

  const daysColor =
    +(data?.data?.Gain || 0) > 0
      ? 'success.main'
      : +(data?.data?.Gain || 0) < 0
      ? 'error.main'
      : 'text.primary';

  const overallPnl = N(data?.data?.MktValue).minus(data?.data?.HoldVal);

  const overallColor =
    +overallPnl > 0
      ? 'success.main'
      : +overallPnl < 0
      ? 'error.main'
      : 'text.primary';

  return (
    <Stack gap={2}>
      {isLoading ? (
        <Skeleton sx={{ height: 120 }} />
      ) : (
        <Paper sx={{ p: 2, py: 2.5, borderRadius: '8px' }}>
          <Stack gap={1}>
            <Typography fontSize={13} color='text.secondary'>
              Market Value
            </Typography>
            <Typography variant='h1'>
              {N(data?.data?.MktValue).format()}
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              Invested Amt:{' '}
              <Typography component='span' variant='body2' color='text.primary'>
                {N(data?.data?.HoldVal).format()}
              </Typography>
            </Typography>
          </Stack>
        </Paper>
      )}
      <Box sx={{ display: 'flex', gap: 2 }}>
        {isLoading ? (
          <Skeleton sx={{ flex: 1, height: 70 }} />
        ) : (
          <Paper
            sx={{
              p: 1.5,
              flex: 1,
              borderRadius: '8px',
              background: (theme) =>
                +(data?.data?.Gain || 0) > 0
                  ? theme.palette.success.gradient
                  : +(data?.data?.Gain || 0) < 0
                  ? theme.palette.error.gradient
                  : theme.palette.background.paper,
            }}
          >
            <Typography fontSize={13}>Day&apos;s P/L</Typography>
            <Typography variant='subtitle1' color={daysColor}>
              {N(data?.data?.Gain).format()}{' '}
              <Typography component='span' variant='body2' color='inherit'>
                ({data?.data?.DayGainPerc}%)
              </Typography>
            </Typography>
          </Paper>
        )}
        {isLoading ? (
          <Skeleton sx={{ flex: 1, height: 70 }} />
        ) : (
          <Paper
            sx={{
              p: 1.5,
              flex: 1,
              borderRadius: '8px',
              background: (theme) =>
                +(overallPnl || 0) > 0
                  ? theme.palette.success.gradient
                  : +(overallPnl || 0) < 0
                  ? theme.palette.error.gradient
                  : theme.palette.background.paper,
            }}
          >
            <Typography fontSize={13}>Overall P/L</Typography>
            <Typography variant='subtitle1' color={overallColor}>
              {N(+overallPnl || 0).format()}{' '}
              <Typography component='span' variant='body2' color='inherit'>
                ({data?.data?.OverallPerc}%)
              </Typography>
            </Typography>
          </Paper>
        )}
      </Box>
    </Stack>
  );
};
