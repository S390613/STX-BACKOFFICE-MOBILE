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
import { OutstandingRequestExtended } from 'types/backoffice';
import { Exchange } from 'types/common';
import { makeString } from 'utils/date';
import { makeCommon } from 'utils/request';
import { OutstandingCard } from './OutstandingCard';
import { OutstandingFilters } from './OutstandingFilters';

export const Outstanding = () => {
  const { party } = useSelector((state) => state.auth);
  const [open, setOpen] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<OutstandingRequestExtended>({
    from: makeString(sub(new Date(), { months: 1 })),
    to: makeString(new Date()),
    segment: 'DERIVATIVE',
  });
  const { data, isLoading, isError } =
    backofficeService.useOutstandingPositionQuery(
      {
        party: party,
        segment: filters.segment === 'EQUITY'
          ? Exchange.NSE
          : filters.segment === 'DERIVATIVE'
          ? Exchange.NSE_FO
          : Exchange.NCDEX,
        fromDate: makeString(sub(new Date(), { months: 1 })),
        toDate: makeString(new Date()),
      },
      {
        skip: !party,
      }
    );
  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'grid'
  );

  return (
    <Stack gap={2}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>Outstanding Positions</Typography>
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
        <OutstandingFilters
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
          ) : data?.data?.length === 0 ? (
            <NoData />
          ) : (
            <Stack direction='row' gap={2} flexWrap='wrap' mt={1.5}>
              {data?.data?.map((d) => (
                <OutstandingCard
                  key={`${[d.contractname, d.scrip].join(';')}`}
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
