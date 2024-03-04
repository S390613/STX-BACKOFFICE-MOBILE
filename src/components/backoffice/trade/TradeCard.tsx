import { Box, Card, Chip, Stack, Typography } from '@mui/material';
import { TextElement } from 'components/TextElement';
import { Trade, TradeEquity } from 'types/backoffice';
import { getCardProps } from 'utils/responsive';

type Props = {
  detail: TradeEquity | Trade;
  fullWidth: boolean;
  filtersOpen: boolean;
};

export const TradeCard = ({ detail, fullWidth, filtersOpen }: Props) => {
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
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Typography variant='h6'>{detail.sname}</Typography>
          {/* <Chip label={detail.excd} /> */}
        </Box>
        <Stack gap={2} mt={2}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement
              label='Rate'
              value={detail.rate}
              flex={1 / 3}
              isCurrency
            />
            <TextElement label='Qty' value={detail.qty} flex={1 / 3} />
            <TextElement
              label='Total Amount'
              value={detail.trade}
              align='right'
              flex={1 / 3}
              isCurrency
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement
              label='Buy | Sell'
              value={detail.bs}
              flex={1 / 3}
              color={
                detail.bs?.toUpperCase() === 'BUY'
                  ? 'success.main'
                  : 'error.main'
              }
              isNaN
            />
            <TextElement
              label='Trade Date'
              value={detail.ttime}
              flex={1 / 3}
              isNaN
            />
            <TextElement
              label='Trade Type'
              value={detail.trdate}
              flex={1 / 3}
              align='right'
              style={{ visibility: 'hidden' }}
              isNaN
            />
          </Box>
        </Stack>
      </Card>
    </>
  );
};
