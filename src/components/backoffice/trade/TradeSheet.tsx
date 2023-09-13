import { Close } from '@mui/icons-material';
import {
  Box,
  Drawer,
  DrawerProps,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { TextElement } from 'components/TextElement';
import { Trade, TradeEquity } from 'types/backoffice';

type Props = { detail: Trade | TradeEquity };

export const TradeSheet = ({
  detail,
  onClose,
  ...rest
}: DrawerProps & Props) => {
  return (
    <Drawer
      {...rest}
      anchor='bottom'
      onClose={onClose}
      PaperProps={{ sx: { p: 2 } }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant='h2'>{detail.sname}</Typography>
        <IconButton onClick={(e) => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </Box>
      <Stack gap={2} my={2}>
        <Paper sx={{ bgcolor: 'background.secondary', p: 1.5, mt: 2 }}>
          <Stack gap={2}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label='Exchange'
                value={detail.excd}
                flex={1 / 3}
                isNaN
              />
              <TextElement
                label='Buy | Sell'
                value={detail.bs}
                color={
                  detail.bs?.toUpperCase() === 'BUY'
                    ? 'success.main'
                    : 'error.main'
                }
                flex={1 / 3}
                isNaN
              />
              <TextElement
                label='Qty'
                value={detail.qty}
                align='right'
                flex={1 / 3}
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label='Rate'
                value={detail.rate}
                flex={1 / 3}
                isCurrency
              />
              <TextElement
                label='Total Amount'
                value={detail.trade}
                flex={1 / 3}
                isCurrency
              />
              <Box flex={1 / 3}></Box>
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Drawer>
  );
};
