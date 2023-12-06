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
import { STCGLTCGReportRequest } from 'types/portfolio';
import { makeDate, makeString } from 'utils/date';
import { N } from 'utils/number';
import { InfoButton } from './InfoButton';
import { STCGLTCGCard } from './STCGLTCGCard';

export const STCGLTCGReport = () => {
  const { party } = useSelector((state) => state.auth);
  const [filters, setFilters] = React.useState<STCGLTCGReportRequest>({
    FromDate: makeString(sub(new Date(), { months: 1 })),
    ToDate: makeString(new Date()),
    Party: party,
  });

  const { data, isLoading, isError } = portfolioService.useStcgLtcgReportQuery(
    filters,
    { skip: !party }
  );


  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'grid'
  );

  const total =
    data?.data?.reduce((total, curr) => (total += curr.SLGain), 0) || 0;

  return (
    <Stack gap={2}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>STCG/LTCG Report</Typography>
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
              <Typography variant='subtitle1'>Total Gain | Loss</Typography>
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
            <STCGLTCGCard
              key={[report.Secu, report.TRDate, report.BuyAVGRate].join(',')}
              report={report}
              fullWidth={selectedView === 'list'}
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
};
