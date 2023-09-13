import { Box, Card, Chip, TableCell, Typography } from '@mui/material';
import { AmountCell } from 'components/AmountCell';
import React from 'react';
import { LedgerHolding } from 'types/backoffice';
import { Exchange } from 'types/common';
import { N } from 'utils/number';
import { CommoditySettlement } from '../settlement/CommoditySettlement';
import { EquitySettlement } from '../settlement/EquitySettlement';

type Props = { transaction: LedgerHolding; filtersOpen?: boolean };

export const BillCell = ({ transaction, filtersOpen }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <>
      <Card
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 1.5,
          alignItems: 'center',
          p: 1.5,
          width: {
            xs: '100%',
            sm: filtersOpen ? '100%' : 'calc(50% - 8px)',
            md: filtersOpen ? 'calc(50% - 8px)' : 'calc(33% - 8px)',
          },
        }}
      >
        <TableCell>
          <Typography sx={{ fontSize: 16, fontWeight: 500 }}>
            {transaction.TRDate}
            <Chip label={transaction.Excd} sx={{ ml: 1 }} />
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
      </Card>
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
