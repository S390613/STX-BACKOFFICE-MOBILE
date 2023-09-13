import {
  Box,
  Card,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { Error as ErrorState } from 'components/states/Error';
import { Loading as LoadingState } from 'components/states/Loading';
import { NoData as NoDataState } from 'components/states/NoData';
import { Error } from 'components/table/Error';
import { Loading } from 'components/table/Loading';
import { NoData } from 'components/table/NoData';
import { backofficeService } from 'services/backoffice';
import { ClientLedgerRequest, LedgerHolding } from 'types/backoffice';
import { N } from 'utils/number';
import { TransactionCell } from './TransactionCell';
import { TransactionRow } from './TransactionRow';

type Props = {
  filters: ClientLedgerRequest;
  show: 'mtf' | 'normal' | 'both';
  view: 'grid' | 'list';
  filtersOpen?: boolean;
};

export const Transactions = ({ filters, show, view, filtersOpen }: Props) => {
  const { data, isLoading, isError } =
    backofficeService.useClientLedgerQuery(filters);

  const transactions = [
    ...((show !== 'normal' && data?.data?.mtf) || []),
    ...((show !== 'mtf' && data?.data?.normal) || []),
  ].filter((trxn) => Boolean(trxn.Amount) && trxn.Amount !== '0');

  const opening = transactions.find(
    (tr) => tr.Narr.toLowerCase().trim() === 'op balance'
  );
  const closing = transactions.find(
    (tr) => tr.Narr.toLowerCase().trim() === 'cl balance'
  );

  const fullWidthCell = (label: string, transaction?: LedgerHolding) => (
    <Card
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        p: 1.5,
        height: 87,
        width: '100%',
      }}
    >
      <Typography sx={{ fontSize: 16, fontWeight: 500 }}>{label}</Typography>
      <Box>
        <Typography
          component='span'
          variant='subtitle1'
          color={
            transaction?.DrCr === 'Dr'
              ? 'error.main'
              : transaction?.DrCr === 'Cr'
              ? 'success.main'
              : 'text.primary'
          }
          noWrap
        >
          {N(transaction?.Amount).format()}{' '}
          <Typography component='span' variant='body2' color='text.secondary'>
            {transaction?.DrCr}
          </Typography>
        </Typography>
      </Box>
    </Card>
  );

  return view === 'list' ? (
    <TableContainer>
      <Table sx={{ borderCollapse: 'separate', borderSpacing: '0 12px' }}>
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
          ) : transactions.length === 0 ? (
            <NoData colSpan={2} />
          ) : (
            transactions.map((row, i) => (
              <TransactionRow key={`${row.Narr}.${i}`} transaction={row} />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  ) : (
    <Stack direction='row' gap={2} flexWrap='wrap' width='100%' pt={1.5}>
      {isError ? (
        <ErrorState />
      ) : isLoading ? (
        <LoadingState />
      ) : transactions.length === 0 ? (
        <NoDataState />
      ) : (
        <>
          {fullWidthCell('Opening Balance', opening)}
          {transactions
            .filter(
              (tr) =>
                tr.Narr.toLocaleLowerCase().trim() !== 'cl balance' &&
                tr.Narr.toLocaleLowerCase().trim() !== 'op balance'
            )
            .map((row, i) => (
              <TransactionCell
                key={`${row.Narr}.${i}`}
                transaction={row}
                filtersOpen={filtersOpen}
              />
            ))}
          {fullWidthCell('Closing Balance', closing)}
        </>
      )}
    </Stack>
  );
};
