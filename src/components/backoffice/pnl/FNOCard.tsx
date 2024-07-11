import { Box, Card, Stack, Typography, Divider, IconButton } from '@mui/material';
import { Info } from '@mui/icons-material';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { FNOPLReport } from 'types/portfolio';
import { N } from 'utils/number';
import { getCardProps } from 'utils/responsive';
import { FNOSheet } from './FNOSheet';
import styles from './pl.module.css'

type Props = { report: FNOPLReport; fullWidth: boolean };

export const FNOCard = ({ report, fullWidth }: Props) => {

  const [open, setOpen] = React.useState<boolean>(false);
  return (<>
    <Card
      {...getCardProps({
        p: 0,
        ...(fullWidth && { width: '100%' }),
      })}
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
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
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
              flex={1 / 3}
              color='error.main'
              isCurrency
            />
          </Box>
          <Divider></Divider>
          <Box sx={{ display: 'flex', gap: 2 }} className={styles.summaryStack}>
            <Stack className={styles.summaryStack2} flex={1 / 3} >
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
            </Stack>
            <Stack className={styles.summaryStack2} flex={1 / 3}>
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
            </Stack>
            <Stack flex={1 / 3}>
              <Stack className={styles.summaryStack2}>
                <Stack direction={'row'} gap={2}>
                  <Typography variant='subtitle1'>Charges & Taxes
                  </Typography>
                  <IconButton
                    sx={{ color: 'primary.main', alignItems: 'self-start' }}
                    onClick={() => setOpen(true)}
                  >
                    <Info fontSize='small' />
                  </IconButton>
                </Stack>
                <Typography sx={{ fontWeight: 500 }}>
                  {N(report['chargesAndTaxes']).format()}
                </Typography>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Stack>
    </Card>
    <FNOSheet report={report} open={open} onClose={() => setOpen(false)} />
  </>)
} 