import { KeyboardArrowRight } from '@mui/icons-material';
import { Box, Card, Stack, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { OutstandingPosition } from 'types/backoffice';
import { getCardProps } from 'utils/responsive';
import { OutstandingSheet } from './OutstandingSheet';

type Props = {
  detail: OutstandingPosition;
  fullWidth: boolean;
  filtersOpen: boolean;
};

export const OutstandingCard = ({ detail, fullWidth, filtersOpen }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);
  return (
    <>
      <Card
        {...getCardProps({
          width: {
            xs: '100%',
            sm: fullWidth ? '100%' : filtersOpen ? '100%' : 'calc(50% - 8px)',
            md: fullWidth
              ? '100%'
              : filtersOpen
              ? 'calc(50% - 8px)'
              : 'calc(33% - 8px)',
          },
        })}
        onClick={() => setOpen(true)}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant='h6'>{detail.scripname}</Typography>
          <KeyboardArrowRight />
        </Box>
        <Stack gap={1} mt={1}>
          <Box sx={{ display: 'flex' }}>
            <TextElement
              label='Contract: '
              value={detail.contractname}
              isNaN
              direction='row'
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement label='Lot | Qty' value={detail.bqty} flex={1 / 3} />
            <TextElement
              label='Avg Rate'
              value={detail.avgrate}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Value'
              value={detail.val}
              align='right'
              flex={1 / 3}
              isCurrency
            />
          </Box>
        </Stack>
      </Card>
      <OutstandingSheet
        open={open}
        onClose={() => setOpen(false)}
        detail={detail}
      />
    </>
  );
};
