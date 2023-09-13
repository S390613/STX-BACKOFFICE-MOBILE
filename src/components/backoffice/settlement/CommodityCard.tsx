import { KeyboardArrowRight } from '@mui/icons-material';
import { Box, Card, Stack, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { CommoditySettlement } from 'types/backoffice';
import { getCardProps } from 'utils/responsive';
import { CommoditySheet } from './CommoditySheet';

type Props = { detail: CommoditySettlement };

export const CommodityCard = ({ detail }: Props) => {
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
          <Typography variant='h6'>{detail.SNAME}</Typography>
          <KeyboardArrowRight />
        </Box>
        <Stack gap={2} mt={2}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement label='Net Qty' value={detail.QTY} flex={1 / 3} />
            <TextElement
              label='Net Value'
              value={detail.NETVALUE}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='STT'
              value={detail.STT}
              align='right'
              flex={1 / 3}
              isCurrency
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement
              label='Mkt Rate'
              value={detail.MRATE}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Trade Date'
              value={detail.TRDATE}
              flex={1 / 3}
              isNaN
            />
            <Box flex={1 / 3}></Box>
          </Box>
        </Stack>
      </Card>
      <CommoditySheet
        settlement={detail}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
