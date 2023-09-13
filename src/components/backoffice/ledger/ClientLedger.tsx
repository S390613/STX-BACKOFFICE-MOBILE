import { ArrowBack, FormatListBulleted, GridView } from '@mui/icons-material';
import {
  Box,
  Breadcrumbs,
  Button,
  Container,
  Dialog,
  Drawer,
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
import { StyledLetter } from 'components/StyledLetter';
import { StyledRow } from 'components/StyledRow';
import { add, sub } from 'date-fns';
import React from 'react';
import { backofficeService } from 'services/backoffice';
import { useSelector } from 'store';
import { ClientLedgerRequest } from 'types/backoffice';
import { Combined, Exchange, Filter, Segment } from 'types/common';
import { makeString } from 'utils/date';
import { N } from 'utils/number';
import { getDialogProps, getDrawerProps } from 'utils/responsive';
import { BackofficeTabs } from '../BackofficeTabs';
import { Transactions } from './Transactions';
import { TransactionsFilters } from './TransactionsFilters';

export const ClientLedger = () => {
  const { party } = useSelector((state) => state.auth);
  const [filters, setFilters] = React.useState<ClientLedgerRequest>({
    combinedon: Combined.INDIVIDUAL,
    excd: Exchange.ALL,
    filteron: Filter.ALL,
    fromdate: makeString(sub(new Date(), { months: 1 })),
    todate: makeString(add(new Date(), { days: 6 })),
    party: party,
    seg: Segment.EQUITY,
    withmrg: 'Y',
    withmtf: 'Y',
  });

  const { data: withMarginData } = backofficeService.useClientLedgerQuery({
    ...filters,
    withmrg: 'Y',
  });
  const { data: withoutMarginData } = backofficeService.useClientLedgerQuery({
    ...filters,
    withmrg: 'N',
  });

  const [transactionsOpen, setTransactionsOpen] =
    React.useState<boolean>(false);
  const [show, setShow] = React.useState<'mtf' | 'normal' | 'both'>('both');
  const [filtersOpen, setFiltersOpen] = React.useState<boolean>(false);
  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'grid'
  );

  const ledgerMargin = withMarginData?.data?.normal?.find(
    (value) => value.Narr.toLowerCase().trim() === 'cl balance'
  );

  const mtfMargin = withMarginData?.data?.mtf?.find(
    (value) => value.Narr.toLowerCase().trim() === 'cl balance'
  );

  const ledger = withoutMarginData?.data?.normal?.find(
    (value) => value.Narr.toLowerCase().trim() === 'cl balance'
  );

  const mtf = withoutMarginData?.data?.mtf?.find(
    (value) => value.Narr.toLowerCase().trim() === 'cl balance'
  );

  const totalMargin = N(ledgerMargin?.Amount).plus(
    mtfMargin?.DrCr === 'Dr' ? -mtfMargin?.Amount : mtfMargin?.Amount
  );

  const total = N(ledger?.Amount).plus(
    mtf?.DrCr === 'Dr' ? -mtf?.Amount : mtfMargin?.Amount
  );

  return (
    <Stack>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          my: 2,
        }}
      >
        <Typography variant='h2'>Ledger Summary</Typography>
        <Box
          sx={{
            height: 50,
            px: 1,
            display: 'flex',
            alignItems: 'end',
            flexDirection: 'column',
            justifyContent: 'center',
            bgcolor: 'error.background',
            borderRadius: '4px',
          }}
        >
          <Typography align='right'>Unbilled</Typography>
          <Typography align='right' variant='subtitle1' color='error.main'>
            {N(0).format()}
          </Typography>
        </Box>
      </Box>
      <TableContainer>
        <Table sx={{ borderCollapse: 'separate', borderSpacing: '0 12px' }}>
          <TableHead>
            <TableRow>
              <TableCell></TableCell>
              <TableCell align='right'>With Margin</TableCell>
              <TableCell align='right'>W/O Margin</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <StyledRow
              onClick={() => {
                setTransactionsOpen(true);
                setShow('normal');
              }}
            >
              <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <StyledLetter>A</StyledLetter>
                  <Stack>
                    <Typography variant='subtitle2'>Ledger</Typography>
                    <Typography
                      variant='subtitle2'
                      color='text.secondary'
                      noWrap
                    >
                      (EQ + F&O + CURR)
                    </Typography>
                  </Stack>
                </Box>
              </TableCell>
              <TableCell
                align='right'
                sx={{
                  color:
                    ledgerMargin?.DrCr === 'Dr'
                      ? 'error.main'
                      : ledgerMargin?.DrCr === 'Cr'
                      ? 'success.main'
                      : 'text.primary',
                }}
              >
                {N(ledgerMargin?.Amount).format()}
              </TableCell>
              <TableCell
                align='right'
                sx={{
                  color:
                    ledger?.DrCr === 'Dr'
                      ? 'error.main'
                      : ledger?.DrCr === 'Cr'
                      ? 'success.main'
                      : 'text.primary',
                }}
              >
                {N(ledger?.Amount).format()}
              </TableCell>
            </StyledRow>
            <StyledRow
              onClick={() => {
                setTransactionsOpen(true);
                setShow('mtf');
              }}
            >
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <StyledLetter>B</StyledLetter>
                  <Typography variant='subtitle2'>MTF</Typography>
                </Box>
              </TableCell>
              <TableCell
                align='right'
                sx={{
                  color:
                    mtfMargin?.DrCr === 'Dr'
                      ? 'error.main'
                      : mtfMargin?.DrCr === 'Cr'
                      ? 'success.main'
                      : 'text.primary',
                }}
              >
                {N(mtfMargin?.Amount).format()}
              </TableCell>
              <TableCell
                align='right'
                sx={{
                  color:
                    mtf?.DrCr === 'Dr'
                      ? 'error.main'
                      : mtf?.DrCr === 'Cr'
                      ? 'success.main'
                      : 'text.primary',
                }}
              >
                {N(mtf?.Amount).format()}
              </TableCell>
            </StyledRow>
            <StyledRow
              onClick={() => {
                setTransactionsOpen(true);
                setShow('both');
              }}
            >
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <StyledLetter>C</StyledLetter>
                  <Stack>
                    <Typography variant='subtitle2'>Total (A + B)</Typography>
                    <Typography
                      variant='subtitle2'
                      color='text.secondary'
                      noWrap
                    >
                      (EQ + MTF)
                    </Typography>
                  </Stack>
                </Box>
              </TableCell>
              <TableCell
                align='right'
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                  color:
                    (ledger?.Amount || 0) > (mtf?.Amount || 0)
                      ? ledger?.DrCr === 'Dr'
                        ? 'error.main'
                        : 'success.main'
                      : (ledger?.Amount || 0) > (mtf?.Amount || 0)
                      ? mtf?.DrCr === 'Dr'
                        ? 'error.main'
                        : 'success.main'
                      : 'text.primary',
                }}
              >
                {totalMargin.format()}
              </TableCell>
              <TableCell
                align='right'
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                  color:
                    (ledger?.Amount || 0) > (mtf?.Amount || 0)
                      ? ledger?.DrCr === 'Dr'
                        ? 'error.main'
                        : 'success.main'
                      : (ledger?.Amount || 0) > (mtf?.Amount || 0)
                      ? mtf?.DrCr === 'Dr'
                        ? 'error.main'
                        : 'success.main'
                      : 'text.primary',
                }}
              >
                {total.format()}
              </TableCell>
            </StyledRow>
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
        <Button
          onClick={() => {
            setTransactionsOpen(true);
            setShow('both');
          }}
        >
          View all Transactions
        </Button>
      </Box>
      <Drawer
        anchor='right'
        open={transactionsOpen}
        onClose={() => setTransactionsOpen(false)}
        PaperProps={{
          sx: { width: '100%', p: 2, bgcolor: 'background.default' },
        }}
        {...getDrawerProps()}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alingItems: 'center',
            gap: 1,
            pb: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton onClick={() => setTransactionsOpen(false)}>
              <ArrowBack />
            </IconButton>
            <Typography variant='h2'>
              {show === 'mtf' ? 'MTF' : show === 'normal' ? 'Ledger' : 'All'}{' '}
              Transactions
            </Typography>
          </Box>
          <FilterButton onClick={() => setFiltersOpen(true)} />
        </Box>
        <TransactionsFilters
          show={show}
          open={filtersOpen}
          onClose={() => setFiltersOpen(false)}
          filters={filters}
          setFilters={setFilters}
        />
        <Transactions filters={filters} show={show} view='list' />
      </Drawer>
      <Dialog
        fullScreen
        open={transactionsOpen}
        onClose={() => setTransactionsOpen(false)}
        {...getDialogProps()}
        PaperProps={{ sx: { bgcolor: 'background.default', pb: 4 } }}
      >
        <BackofficeTabs />
        <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', py: 1 }}>
          <Container>
            <Breadcrumbs>
              <Typography
                color='text.primary'
                sx={{ cursor: 'pointer' }}
                onClick={() => setTransactionsOpen(false)}
              >
                Ledger Summary
              </Typography>
              <Typography>
                {show === 'mtf' ? 'MTF' : show === 'normal' ? 'Ledger' : 'All'}{' '}
                Transactions
              </Typography>
            </Breadcrumbs>
          </Container>
        </Box>
        <Container>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              my: 4,
            }}
          >
            <Typography variant='h2'>
              {show === 'mtf' ? 'MTF' : show === 'normal' ? 'Ledger' : 'All'}{' '}
              Transactions
            </Typography>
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
              <FilterButton onClick={() => setFiltersOpen((prev) => !prev)} />
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TransactionsFilters
              show={show}
              filters={filters}
              setFilters={setFilters}
              open={filtersOpen}
              onClose={() => setFiltersOpen(false)}
            />
            <Inner open={filtersOpen}>
              <Transactions
                filters={filters}
                show={show}
                view={selectedView}
                filtersOpen={filtersOpen}
              />
            </Inner>
          </Box>
        </Container>
      </Dialog>
    </Stack>
  );
};
