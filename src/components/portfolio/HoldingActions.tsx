import {
  AccountBalanceWalletOutlined,
  ArticleOutlined,
  NotificationsOutlined,
} from '@mui/icons-material';
import { Box, Paper, Stack, Typography } from '@mui/material';
import React from 'react';
import { Holding } from 'types/portfolio';
import { HoldingDetail } from './HoldingDetails';

type Props = { symbol: Holding; close: () => void };

export const HoldingActions = ({ symbol, close }: Props) => {
  const [open, setOpen] = React.useState<boolean>(false);
  return (
    <>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Paper
          sx={{
            bgcolor: 'background.secondary',
            p: 2,
            flex: 1,
            boxShadow: 2,
            cursor: 'pointer',
          }}
          onClick={() => setOpen(true)}
        >
          <Stack alignItems='center' color='text.secondary' gap={0.5}>
            <AccountBalanceWalletOutlined />
            <Typography variant='body2' textAlign='center' noWrap>
              Holding details
            </Typography>
          </Stack>
        </Paper>
        <HoldingDetail
          open={open}
          onClose={() => setOpen(false)}
          holding={symbol}
          close={close}
        />
        <Paper
          sx={{
            bgcolor: 'background.secondary',
            p: 2,
            flex: 1,
            boxShadow: 2,
            cursor: 'pointer',
          }}
        >
          <Stack alignItems='center' color='text.secondary' gap={0.5}>
            <ArticleOutlined />
            <Typography variant='body2' textAlign='center' noWrap>
              Scrip Info
            </Typography>
          </Stack>
        </Paper>
        <Paper
          sx={{
            bgcolor: 'background.secondary',
            p: 2,
            flex: 1,
            boxShadow: 2,
            cursor: 'pointer',
          }}
        >
          <Stack alignItems='center' color='text.secondary' gap={0.5}>
            <NotificationsOutlined />
            <Typography variant='body2' textAlign='center' noWrap>
              Alerts
            </Typography>
          </Stack>
        </Paper>
      </Box>
      {/* <Box sx={{ display: 'flex', gap: 2 }}>
        <Button
          variant='contained'
          fullWidth
          color='success'
          sx={{
            boxShadow: (theme) => theme.palette.success.shadow,
          }}
        >
          Buy
        </Button>
        <Button
          variant='contained'
          fullWidth
          color='error'
          sx={{
            boxShadow: (theme) => theme.palette.error.shadow,
          }}
        >
          Sell
        </Button>
      </Box> */}
    </>
  );
};
