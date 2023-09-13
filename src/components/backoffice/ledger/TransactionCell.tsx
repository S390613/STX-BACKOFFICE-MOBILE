import { Box, Card, Chip, Typography } from '@mui/material';
import React from 'react';
import { LedgerHolding } from 'types/backoffice';
import { Exchange } from 'types/common';
import { N } from 'utils/number';
import { CommoditySettlement } from '../settlement/CommoditySettlement';
import { EquitySettlement } from '../settlement/EquitySettlement';

type Props = { transaction: LedgerHolding; filtersOpen?: boolean };

export const TransactionCell = ({ transaction, filtersOpen }: Props) => {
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
        <Box>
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
        </Box>
        <Box>
          <Typography
            component='span'
            variant='subtitle1'
            color={
              transaction.DrCr === 'Dr'
                ? 'error.main'
                : transaction.DrCr === 'Cr'
                ? 'success.main'
                : 'text.primary'
            }
            noWrap
          >
            {N(transaction.Amount).format()}{' '}
            <Typography component='span' variant='body2' color='text.secondary'>
              {transaction.DrCr}
            </Typography>
          </Typography>
        </Box>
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
