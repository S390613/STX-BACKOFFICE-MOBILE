import { FormatListBulleted, GridView } from '@mui/icons-material';
import { Box, IconButton, Stack, Typography } from '@mui/material';
import { FilterButton } from 'components/FilterButton';
import { Inner } from 'components/Inner';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import { sub } from 'date-fns';
import React from 'react';
import { backofficeService } from 'services/backoffice';
import { useSelector } from 'store';
import {
  TradeConfirmationRequest,
  TradeConfirmationResponse,
} from 'types/backoffice';
import { makeString } from 'utils/date';
import { TradeCard } from './TradeCard';
import { TradeFilters } from './TradeFilters';

type SegmentRes = keyof NonNullable<TradeConfirmationResponse['data']>;
type SegmentReq = TradeConfirmationRequest['Segment'];

const getSegment = (segment: SegmentReq): SegmentRes => {
  if (segment === 'COMMODITY') return 'TradeCommodity';
  if (segment === 'DERIVATIVE') return 'TradeDerrivative';
  return 'TradeEquity';
};

export const TradeConfirmation = () => {
  const { party } = useSelector((state) => state.auth);
  const [open, setOpen] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<TradeConfirmationRequest>({
    Party: party,
    FromDate: makeString(sub(new Date(), { days: 15 })),
    ToDate: makeString(new Date()),
    Segment: 'EQUITY',
  });
  const { data, isLoading, isError } =
    backofficeService.useTradeConfirmationQuery({
      ...filters,
      seg: filters.Segment,
    }, { skip: !party });
  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'grid'
  );

  return (
    <Stack sx={{ gap: 2 }}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>Trade Confirmation</Typography>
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
          <FilterButton onClick={() => setOpen((prev) => !prev)} />
        </Box>
      </Box>
      <FilterButton
        withText
        onClick={() => setOpen(true)}
        sx={{ display: { xs: 'flex', md: 'none' } }}
      />
      <Box sx={{ display: 'flex', gap: 2 }}>
        <TradeFilters
          open={open}
          onClose={() => setOpen(false)}
          filters={filters}
          setFilters={setFilters}
        />
        <Inner open={open}>
          {isLoading ? (
            <Loading />
          ) : isError ? (
            <Error />
          ) : data?.data?.[getSegment(filters.Segment)]?.length === 0 ? (
            <NoData />
          ) : (
            <Stack direction='row' gap={2} flexWrap='wrap' mt={1.5}>
              {data?.data?.[getSegment(filters.Segment)]?.map((d) => (
                <TradeCard
                  key={`${[d.ordno, d.trade].join(';')}`}
                  detail={d}
                  filtersOpen={open}
                  fullWidth={selectedView === 'list'}
                />
              ))}
            </Stack>
          )}
        </Inner>
      </Box>
    </Stack>
  );
};
