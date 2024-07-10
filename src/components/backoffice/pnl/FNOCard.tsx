import { Box, Card, Stack, Typography, Divider } from '@mui/material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { FNOPLReport } from 'types/portfolio';
import { N } from 'utils/number';
import { getCardProps } from 'utils/responsive';
import { FNOSheet } from './FNOSheet';

type Props = { report: FNOPLReport; fullWidth: boolean };

export const FNOCard = ({ report, fullWidth }: Props) => {

  const [open, setOpen] = React.useState<boolean>(false);
  return (<>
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
            {report.scripName}
          </Typography>
        </Box>
        <Stack gap={2} mt={2} p={2} pt={0}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement label='Opening Qty' value={report.openingBuyQty} flex={1 / 3} />
            <TextElement
              label='Opening Price'
              value={report.openingBuyRate}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Opening Value'
              value={report.openingBuyVal}
              align='right'
              flex={1 / 3}
              color='success.main'
              isCurrency
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement label='Buy Qty' value={report.buyQty} flex={1 / 3} />
            <TextElement
              label='Buy Price'
              value={report.buyRate}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Buy Value'
              value={report.buyValue}
              align='right'
              flex={1 / 3}
              color='success.main'
              isCurrency
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement
              label='Sell Qty'
              value={report.sellQty}
              flex={1 / 3}
            />
            <TextElement
              label='Sell Price'
              value={report.sellRate}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Sell Value'
              value={report.sellValue}
              align='right'
              flex={1 / 3}
              color='error.main'
              isCurrency
            />
          </Box>
          <Divider></Divider>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box flex={1 / 3}>
              <Typography variant='subtitle1'>Realized P&L
              </Typography>
              <Typography
                sx={{
                  fontWeight: 500,
                  color:
                    report['realizedPnL'] > 0
                      ? 'success.main'
                      : report['realizedPnL'] < 0
                        ? 'error.main'
                        : 'text.primary',
                }}
              >
                {N(report['realizedPnL']).format()}

              </Typography>
            </Box>
            <Box flex={1 / 3}>
              <Typography variant='subtitle1'>Unrealized P&L
              </Typography>
              <Typography
                sx={{
                  fontWeight: 500,
                  color:
                    report['unrealizedPnL'] > 0
                      ? 'success.main'
                      : report['unrealizedPnL'] < 0
                        ? 'error.main'
                        : 'text.primary',
                }}
              >
                {N(report['unrealizedPnL']).format()}
              </Typography>
            </Box>
            <Box flex={1 / 3} textAlign={'right'}>
              <Typography variant='subtitle1'>Charges & Taxes
              </Typography>
              <Typography sx={{ fontWeight: 500 }}>
                {N(report['chargesAndTaxes']).format()}
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Stack>
    </Card>
    <FNOSheet report={report} open={open} onClose={() => setOpen(false)} />
  </>)
} 