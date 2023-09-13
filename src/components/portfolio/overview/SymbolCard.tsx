import { KeyboardArrowRight } from '@mui/icons-material';
import { Box, Card, Stack, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { Holding } from 'types/portfolio';
import { N } from 'utils/number';
import { getCardProps } from 'utils/responsive';
import { SymbolSheet } from './SymbolSheet';

type Props = { symbol: Holding };

export const SymbolCard = ({ symbol }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <>
      <Card {...getCardProps()} onClick={() => setOpen(true)}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant='h6'>{symbol.Name}</Typography>
          <KeyboardArrowRight />
        </Box>
        <Stack gap={2} mt={2}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Typography variant='body2' component='span'>
                {symbol.Holding} x{' '}
              </Typography>
              <Typography
                variant='body2'
                component='span'
                color='text.secondary'
              >
                Avg Price :{' '}
              </Typography>
              <Typography variant='body2' component='span'>
                {N(symbol.AVGRate).format()}
              </Typography>
            </Box>
            <TextElement
              label='LTP: '
              value={symbol.MKTRate}
              isCurrency
              isLTP
              direction='row'
            />
          </Box>
          <Box sx={{ display: 'flex' }}>
            <TextElement
              label={"Day's P&L"}
              value={symbol.Gain}
              color={
                symbol.Gain > 0
                  ? 'success.main'
                  : symbol.Gain < 0
                  ? 'error.main'
                  : 'text.primary'
              }
              isCurrency
              bracketValue={`(${symbol.DayPerChange}%)`}
              flex={1 / 2}
            />
            <TextElement
              label={'Overall P&L'}
              value={symbol.Unrealise}
              color={
                symbol.Unrealise > 0
                  ? 'success.main'
                  : symbol.Unrealise < 0
                  ? 'error.main'
                  : 'text.primary'
              }
              isCurrency
              bracketValue={`(${symbol.OverAllperchange}%)`}
              flex={1 / 2}
              align='right'
            />
          </Box>
        </Stack>
      </Card>
      <SymbolSheet symbol={symbol} open={open} onClose={() => setOpen(false)} />
    </>
  );
};
