import { KeyboardArrowRight } from '@mui/icons-material';
import { Box, Card, Stack, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { EquitySettlement } from 'types/backoffice';
import { getCardProps } from 'utils/responsive';
import { EquitySheet } from './EquitySheet';

type Props = { detail: EquitySettlement };

export const EquityCard = ({ detail }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <>
      <Card sx={{ p: 2 }} {...getCardProps()} onClick={() => setOpen(true)}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant='h6'>{detail.sname}</Typography>
          <KeyboardArrowRight />
        </Box>
        <Stack gap={2} mt={2}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement label='Net Qty' value={detail.netqty} flex={1 / 3} />
            <TextElement
              label='Net Value'
              value={detail.netvalue}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='STT'
              value={detail.stt}
              align='right'
              flex={1 / 3}
              isCurrency
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement
              label='Avg Rate'
              value={detail.avgrate}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Trade Date'
              value={detail.trdate}
              flex={1 / 3}
              isNaN
            />
            <Box flex={1 / 3}></Box>
          </Box>
        </Stack>
      </Card>
      <EquitySheet
        settlement={detail}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
