import { KeyboardArrowRight } from '@mui/icons-material';
import { Box, Card, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { MyHolding } from 'types/backoffice';
import { getCardProps } from 'utils/responsive';
import { HoldingSheet } from './HoldingSheet';

type Props = { holding: MyHolding; fullWidth: boolean };

export const HoldingCard = ({ holding, fullWidth }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);

  return (
    <>
      <Card
        {...getCardProps({
          ...(fullWidth && { p: 1.5, width: '100%' }),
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
          <Typography variant='subtitle1'>{holding.sname}</Typography>
          <KeyboardArrowRight />
        </Box>
        <Box sx={{ display: 'flex', mt: 2 }}>
          <TextElement label='Qty' value={holding.qty} flex={1 / 3} />
          <TextElement
            label='Rate'
            value={holding.rate}
            isCurrency
            flex={1 / 3}
          />
          <TextElement
            label='Value'
            value={holding.netvalue}
            isCurrency
            flex={1 / 3}
            align='right'
          />
        </Box>
      </Card>
      <HoldingSheet
        open={open}
        onClose={() => setOpen(false)}
        holding={holding}
      />
    </>
  );
};
