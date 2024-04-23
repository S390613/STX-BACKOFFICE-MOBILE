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
    ...((data?.data?.mtf) || []),
  ]
    .map(trnx => {
      let amount = trnx.CreditAmount, DrCr = "Cr";
      if (parseFloat(trnx.CreditAmount) !== 0) {
        amount = trnx.CreditAmount;
        DrCr = 'Cr';
      } else if (parseFloat(trnx.DebitAmount) !== 0) {
        amount = trnx.DebitAmount;
        DrCr = 'Dr';
      }
      return { ...trnx, Amount: amount, DrCr: DrCr }
    });

  const openingTransactions = transactions.filter((trnx) => {
    return trnx.Narr.trim() === 'OPENING BALANCE'
  });

  const totalCreditAmount = openingTransactions.reduce((total, trnx) => {
    return total + parseFloat(trnx.CreditAmount);
  }, 0);

  const totalDebitAmount = openingTransactions.reduce((total, trnx) => {
    return total + parseFloat(trnx.DebitAmount);
  }, 0);

  const openingAmount = totalCreditAmount - totalDebitAmount;

  const opening = { ...openingTransactions[0], Amount: openingAmount.toString(), DrCr: openingAmount >= 0 ? 'Cr' : 'Dr' };

  const closing = transactions.map(trnx => {
    return { ...trnx, Amount: trnx.RunningBalance, DrCr: parseFloat(trnx.RunningBalance) >= 0 ? 'Cr' : 'Dr' }
  }).slice(-1)[0];

  if (closing) {
    closing.Narr = 'CLOSING BALANCE';
  }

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
      <>
      {fullWidthCell('Opening Balance', opening)}
    <TableContainer>
      <Table sx={{ borderCollapse: 'separate', borderSpacing: '0 12px' }}>
        <TableBody>
          {isError ? (
            <Error colSpan={2} />
          ) : isLoading ? (
            <Loading colSpan={2} />
          ) : transactions.length === 0 ? (
            <NoData colSpan={2} />
          ) : (
              <>
                {[...transactions].filter(row => row.Narr.trim() !== 'OPENING BALANCE').map((row, i) => (
                    <TransactionRow key={`${row.Narr}.${i}`} transaction={row} />
                ))}
              </>
          )}
        </TableBody>
      </Table>
    </TableContainer>
        {fullWidthCell('Closing Balance', closing)}
        </>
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
            .filter(row => row.Narr.trim() !== 'OPENING BALANCE')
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
