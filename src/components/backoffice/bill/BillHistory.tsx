import { FormatListBulleted, GridView } from '@mui/icons-material';
import {
  Box,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { FilterButton } from 'components/FilterButton';
import { Inner } from 'components/Inner';
import { Error as ErrorState } from 'components/states/Error';
import { Loading as LoadingState } from 'components/states/Loading';
import { NoData as NoDataState } from 'components/states/NoData';
import { Error } from 'components/table/Error';
import { Loading } from 'components/table/Loading';
import { NoData } from 'components/table/NoData';
import { add, sub } from 'date-fns';
import React from 'react';
import { backofficeService } from 'services/backoffice';
import { useSelector } from 'store';
import { ClientLedgerRequest } from 'types/backoffice';
import { Combined, Exchange, Filter, Segment } from 'types/common';
import { makeString } from 'utils/date';
import { BillCell } from './BillCell';
import { BillFilters } from './BillFilters';
import { BillRow } from './BillRow';

export const BillHistory = () => {
  const { party } = useSelector((state) => state.auth);
  const [open, setOpen] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<ClientLedgerRequest>({
    combinedon: Combined.INDIVIDUAL,
    excd: Exchange.ALL,
    filteron: Filter.ALL,
    fromdate: makeString(sub(new Date(), { months: 1 })),
    todate: makeString(new Date()),
    party: party,
    seg: Segment.ALL,
    withmrg: 'Y',
    withmtf: 'Y',
  });
  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'list'
  );

  const { data, isLoading, isError } =
    backofficeService.useClientLedgerQuery(filters);

  const bills =
    [...(data?.data?.mtf || [])].filter(trnx => trnx.Narr !== 'OPENING BALANCE').map(trnx => {
      let amount = trnx.CreditAmount, DrCr = "Cr";
      if (parseFloat(trnx.CreditAmount) > 0) {
        amount = trnx.CreditAmount;
        DrCr = 'Cr';
      } else if (parseFloat(trnx.DebitAmount) > 0) {
        amount = trnx.DebitAmount;
        DrCr = 'Dr';
      }
      return { ...trnx, Amount: amount, DrCr: DrCr }
    });

  return (
    <Stack gap={2}>
      <FilterButton
        withText
        onClick={() => setOpen(true)}
        sx={{ display: { xs: 'flex', md: 'none' } }}
      />
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>Bill History</Typography>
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
      <Box sx={{ display: 'flex', gap: 2 }}>
        <BillFilters
          open={open}
          onClose={() => setOpen(false)}
          filters={filters}
          setFilters={setFilters}
        />
        <Inner open={open}>
          {selectedView === 'grid' ? (
            // Grid view
            <Stack direction='row' gap={2} flexWrap='wrap' mt={1.5} sx={{ display: { xs: 'flex', md: 'flex' } }}>
              {isError ? (
                <ErrorState />
              ) : isLoading ? (
                <LoadingState />
              ) : bills.length === 0 ? (
                <NoDataState />
              ) : (
                bills.map((row, i) => (
                  <BillCell
                    key={`${row.Narr}.${i}`}
                    transaction={row}
                    filtersOpen={open}
                  />
                ))
              )}
            </Stack>
          ) : null}
          {selectedView === 'list' ? (
            // Table view
            <TableContainer sx={{ display: { xs: 'block', md: 'block' } }}>
              <Table
                sx={{ borderCollapse: 'separate', borderSpacing: '0 12px' }}
              >
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell align='right'>Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {isError ? (
                    <Error colSpan={2} />
                  ) : isLoading ? (
                    <Loading colSpan={2} />
                  ) : bills.length === 0 ? (
                    <NoData colSpan={2} />
                  ) : (
                    bills.filter(row => row.Narr.trim() !== 'OPENING BALANCE').map((row, i) => (
                      <BillRow key={`${row.Narr}.${i}`} transaction={row} />
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          ) : null}
        </Inner>
      </Box>
    </Stack>
  );
};
