import { KeyboardArrowRight } from '@mui/icons-material';
import { Box, Card, Stack, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { STCGLTCGReportGrouped } from 'types/portfolio';
import { N } from 'utils/number';
import { getCardProps } from 'utils/responsive';
import { STCGLTCGSheet } from './STCGLTCGSheet';

type Props = { report: STCGLTCGReportGrouped; fullWidth: boolean };

export const STCGLTCGCard = ({ report, fullWidth }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);
 
  return (
    <>
      <Card
        {...getCardProps({
          p: 0,
          ...(fullWidth && { width: '100%' }),
        })}
        onClick={() => setOpen(true)}
      >
        <Stack justifyContent='space-between' height='100%'>
          <Box
            sx={{
              p: 2,
              pb: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant='h6' noWrap>
              {report.Name}
            </Typography>
            <KeyboardArrowRight />
          </Box>
          <Stack gap={2} mt={2} p={2} pt={0}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement label='Buy Qty' value={report.BuyQTY} flex={1 / 3} />
              <TextElement
                label='Buy Avg. Price'
                value={report.BuyAVGRate}
                flex={1 / 3}
                isCurrency
              />
              <TextElement
                label='Buy Val'
                value={report.Val}
                align='right'
                flex={1 / 3}
                color='success.main'
                isCurrency
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label='Sell Qty'
                value={report.SellQTY}
                flex={1 / 3}
              />
              <TextElement
                label='Sell Avg. Price'
                value={report.SellAVGRate}
                flex={1 / 3}
                isCurrency
              />
              <TextElement
                label='Sell Val'
                value={report.SellVal}
                align='right'
                flex={1 / 3}
                color='error.main'
                isCurrency
              />
            </Box>
          </Stack>
          <Box
            sx={{
              bgcolor:
                report.SGain > 0
                  ? 'success.background'
                  : report.SGain < 0
                  ? 'error.background'
                  : 'background.light',
              p: 2,
              py: 1,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant='subtitle1'>Total Gain | Loss</Typography>
            <Typography
              variant='subtitle1'
              color={
                report.SLGain > 0
                  ? 'success.main'
                  : report.SLGain < 0
                  ? 'error.main'
                  : 'text.primary'
              }
            >
              {N(report.SLGain).format()}
            </Typography>
          </Box>
        </Stack>
      </Card>
      <STCGLTCGSheet
        report={report}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
