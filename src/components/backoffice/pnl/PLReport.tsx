import { FormatListBulleted, GridView } from '@mui/icons-material';
import {
  Box,
  IconButton,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { StyledDatePicker } from 'components/StyledDatePicker';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import { sub } from 'date-fns';
import React from 'react';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { PLReportRequest } from 'types/portfolio';
import { makeDate, makeString } from 'utils/date';
import { N } from 'utils/number';
import { InfoButton } from './InfoButton';
import { PLCard } from './PLCard';

export const PLReport = () => {
  const { party } = useSelector((state) => state.auth);
  const [filters, setFilters] = React.useState<PLReportRequest>({
    FromDate: makeString(sub(new Date(), { months: 1 })),
    ToDate: makeString(new Date()),
    Party: party,
  });

  const { data, isLoading, isError } = portfolioService.usePlReportQuery(
    filters,
    { skip: !party }
  );

  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'list'
  );

  const total =
    data?.data?.reduce((total, curr) => (total += curr.TotalGainLoss), 0) || 0;

  return (
    <Stack gap={2}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>P/L Report</Typography>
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
        <Skeleton sx={{ height: 90 }} />
      ) : (
        <Paper sx={{ px: 1.5, py: 2.5 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'start',
              gap: 2,
            }}
          >
            <Stack gap={0.5}>
              <Typography variant='subtitle1'>Overall Gain | Loss</Typography>
              <Typography
                variant='h2'
                sx={{
                  color:
                    total > 0
                      ? 'success.main'
                      : total < 0
                      ? 'error.main'
                      : 'text.primary',
                }}
              >
                {N(total).format()}
              </Typography>
            </Stack>
            <InfoButton />
          </Box>
        </Paper>
      )}
      <Box sx={{ display: 'flex', gap: 1.5 }}>
        <StyledDatePicker
          format='yyyy/MM/dd'
          value={makeDate(filters.FromDate)}
          onChange={(value: Date | null) => {
            if (value) {
              setFilters((prev) => ({
                ...prev,
                FromDate: makeString(value),
              }));
            }
          }}
        />
        <StyledDatePicker
          format='yyyy/MM/dd'
          value={makeDate(filters.ToDate)}
          onChange={(value: Date | null) => {
            if (value) {
              setFilters((prev) => ({
                ...prev,
                ToDate: makeString(value),
              }));
            }
          }}
        />
      </Box>
      {isLoading ? (
        <Loading />
      ) : isError ? (
        <Error />
      ) : data?.data?.length === 0 ? (
        <NoData />
      ) : (
        <Stack direction='row' flexWrap='wrap' gap={2}>
          {data?.data?.map((report) => (
            <PLCard
              key={[report.Secu, report.OpDate, report.BuyAVGRate].join(',')}
              report={report}
              fullWidth={selectedView === 'list'}
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
};
