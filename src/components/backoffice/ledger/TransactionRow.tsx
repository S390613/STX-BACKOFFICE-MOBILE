import { Box, Chip, TableCell, Typography } from '@mui/material';
import { AmountCell } from 'components/AmountCell';
import { StyledRow } from 'components/StyledRow';
import React from 'react';
import { LedgerHolding } from 'types/backoffice';
import { Exchange } from 'types/common';
import { N } from 'utils/number';
import { CommoditySettlement } from '../settlement/CommoditySettlement';
import { EquitySettlement } from '../settlement/EquitySettlement';

type Props = { transaction: LedgerHolding };

export const TransactionRow = ({ transaction }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <>
      <StyledRow>
        <TableCell>
          <Typography sx={{ fontSize: 16, fontWeight: 500 }}>
            {transaction.TRDate}
          </Typography>
          {transaction.Settlement ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Typography
                component='span'
                sx={{ font: 'inherit', lineHeight: 1.43 }}
              >
                Sett.
              </Typography>
              <Typography
                component='span'
                onClick={() => setOpen(true)}
                sx={{
                  font: 'inherit',
                  fontWeight: 500,
                  lineHeight: 1.43,
                  color: 'primary.main',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                {transaction.Settlement}
              </Typography>
              <Chip label={transaction.TRDate} sx={{ ml: 1 }} />
            </Box>
          ) : (
            <Typography variant='body2' color='text.secondary' mt={0.5}>
              {transaction.Narr}
            </Typography>
          )}
        </TableCell>
        <AmountCell align='right' type={transaction.DrCr}>
          {N(transaction.Amount).format()}
        </AmountCell>
      </StyledRow>
      {transaction.Settlement?.startsWith('M') ? (
        <CommoditySettlement
          open={open}
          exchange={
            Exchange[
              (transaction.Excd?.split(' ')?.join('_') ||
                'ALL') as keyof typeof Exchange
            ]
          }
          bill={transaction.BillNo?.trim()?.toUpperCase()}
          onClose={() => setOpen(false)}
          settlement={transaction.Settlement}
        />
      ) : (
        <EquitySettlement
          open={open}
          exchange={
            Exchange[
              (transaction.Excd?.split(' ')?.join('_') ||
                'ALL') as keyof typeof Exchange
            ]
          }
          bill={transaction.BillNo?.trim()?.toUpperCase()}
          onClose={() => setOpen(false)}
          settlement={transaction.Settlement}
        />
      )}
    </>
  );
};
