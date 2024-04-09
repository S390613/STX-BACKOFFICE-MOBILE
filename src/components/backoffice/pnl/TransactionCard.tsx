import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { Box, Button, Card, Stack } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { PLReport } from 'types/portfolio';
import { getCardProps } from 'utils/responsive';

type Props = { detail: PLReport; fullWidth: boolean };

export const TransactionCard = ({ detail, fullWidth }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <Card
      {...getCardProps({
        p: 0,
        width: { xs: '100%', md: fullWidth ? '100%' : 'calc(50% - 16px)' },
      })}
    >
      <Stack
        gap={1}
        sx={{ p: { xs: 1.5, md: 2.5 } }}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Box sx={{ display: 'flex' }}>
          <TextElement
            label='Opening Date'
            value={detail.OpDate}
            isNaN
            flex={1 / 3}
          />
          <TextElement
            label='Opening Qty'
            color='success.main'
            value={detail.OPQTY}
            flex={1 / 3}
          />
          <TextElement
            label='Opening Avg Rate'
            value={detail.OPAVGRate}
            color='success.main'
            isCurrency
            sx={{ display: { xs: 'none', md: 'flex' } }}
            flex={1 / 3}
          />
          <TextElement
            label='Opening Value'
            value={detail.OPValue}
            color='success.main'
            isCurrency
            flex={1 / 3}
            align='right'
          />
        </Box>
        <Box sx={{ display: 'flex' }}>
          <TextElement
            label='Buy Date'
            value={detail.BuyDate}
            isNaN
            flex={1 / 3}
          />
          <TextElement
            label='Buy Qty'
            color='success.main'
            value={detail.BuyQTY}
            flex={1 / 3}
          />
          <TextElement
            label='Buy Avg Rate'
            value={detail.BuyAVGRate}
            color='success.main'
            isCurrency
            sx={{ display: { xs: 'none', md: 'flex' } }}
            flex={1 / 3}
          />
          <TextElement
            label='Buy Value'
            value={detail.BuyValue}
            color='success.main'
            isCurrency
            flex={1 / 3}
            align='right'
          />
        </Box>
        <Box sx={{ display: 'flex' }}>
          <TextElement
            label='Sell Date'
            value={detail.StrDate}
            isNaN
            flex={1 / 3}
          />
          <TextElement
            label='Sell Qty'
            color='error.main'
            value={detail.SellQTY}
            flex={1 / 3}
          />
          <TextElement
            label='Sell Avg Rate'
            value={detail.SellAVGRate}
            color='error.main'
            sx={{ display: { xs: 'none', md: 'flex' } }}
            isCurrency
            flex={1 / 3}
          />
          <TextElement
            label='Sell Value'
            value={detail.SellVal}
            color='error.main'
            isCurrency
            flex={1 / 3}
            align='right'
          />
        </Box>
        <Box sx={{ display: { xs: open ? 'flex' : 'none', md: 'flex' } }}>
          <TextElement
            label='Buy Avg Rate'
            value={detail.BuyAVGRate}
            color='success.main'
            isCurrency
            sx={{ display: { xs: 'flex', md: 'none' } }}
            flex={1 / 3}
          />
          <TextElement
            label='Sell Avg Rate'
            value={detail.SellAVGRate}
            color='error.main'
            sx={{ display: { xs: 'flex', md: 'none' } }}
            isCurrency
            flex={1 / 3}
          />
          <TextElement
            label='STT Paid'
            value={detail.STTPaid}
            isCurrency
            flex={{ xs: 1 / 3, md: 1 / 4 }}
            align={{ xs: 'right', md: 'left' }}
          />
          <TextElement
            label='Market Rate'
            value={detail.MKTRate}
            isNaN
            sx={{ display: { xs: 'none', md: 'flex' } }}
            flex={1 / 4}
          />
        </Box>
        <Box sx={{ display: { xs: open ? 'flex' : 'none', md: 'flex' } }}>
          <TextElement
            label='Market Rate'
            value={detail.MKTRate}
            isNaN
            sx={{ display: { xs: 'flex', md: 'none' } }}
            flex={1 / 4}
          />
        </Box>
      </Stack>
      <Stack
        sx={{
          bgcolor: 'background.light',
          gap: 1,
          px: 1.5,
          display: { xs: 'flex', md: 'none' },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            onClick={() => setOpen((prev) => !prev)}
            color='primary'
            endIcon={open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          >
            {open ? 'Hide Details' : 'Show Details'}
          </Button>
        </Box>
      </Stack>
    </Card>
  );
};
