import { KeyboardArrowRight } from '@mui/icons-material';
import { Box, Card, Stack, Typography } from '@mui/material';
import { LTP } from 'components/LTP';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { HoldDiff, Holding } from 'types/portfolio';
import { getCardProps } from 'utils/responsive';
import { HoldDiffSheet } from './HoldDiffSheet';

type Props = { symbol: Holding & HoldDiff };

export const HoldDiffCard = ({ symbol }: Props) => {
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
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Typography variant='body2' component='span' color='text.secondary'>
              Qty Diff:{' '}
            </Typography>
            <Typography variant='body2' component='span'>
              {symbol.Diff}
            </Typography>
            <Typography variant='body2' component='span' color='text.secondary'>
              |
            </Typography>
            <Typography variant='body2' component='span' color='text.secondary'>
              LTP :{' '}
            </Typography>
            <LTP fontSize={12} fontWeight={400} value={symbol.MKTRate} />
          </Box>
          <Box sx={{ display: 'flex' }}>
            <TextElement
              label='Market Value'
              value={symbol.MKTValue}
              flex={5 / 12}
              isCurrency
            />
            <TextElement
              label='Port Qty'
              value={symbol.Portfolio}
              flex={3.5 / 12}
            />
            <TextElement
              label='DP Qty'
              value={symbol.DPhold}
              flex={3.5 / 12}
              align='right'
            />
          </Box>
        </Stack>
      </Card>
      <HoldDiffSheet
        symbol={symbol}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
