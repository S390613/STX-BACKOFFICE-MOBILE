import { AddBox, Close } from '@mui/icons-material';
import {
  Box,
  Button,
  Dialog,
  Drawer,
  DrawerProps,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { LTP } from 'components/LTP';
import { TextElement } from 'components/TextElement';
import React from 'react';
import { ActionType, HoldDiff, Holding } from 'types/portfolio';
import { getDialogProps, getDrawerProps } from 'utils/responsive';
import { AddTransaction } from '../AddTransaction';
import { HoldingActions } from '../HoldingActions';

type SymbolProps = { symbol: Holding & HoldDiff };

export const HoldDiffSheet = ({
  open: drawerOpen = false,
  symbol,
  onClose,
  ...rest
}: DrawerProps & SymbolProps) => {
  const [open, setOpen] = React.useState<boolean>(false);
  const content = (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant='h2'>{symbol.Name}</Typography>
        <IconButton onClick={(e) => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </Box>
      <Stack gap={2} mt={2}>
        <Stack gap={2}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Typography
                variant='body2'
                component='span'
                color='text.secondary'
              >
                Qty Diff:{' '}
              </Typography>
              <Typography variant='body2' component='span'>
                {symbol.Diff}
              </Typography>
              <Typography
                variant='body2'
                component='span'
                color='text.secondary'
              >
                |
              </Typography>
              <Typography
                variant='body2'
                component='span'
                color='text.secondary'
              >
                LTP :{' '}
              </Typography>{' '}
              <LTP fontSize={12} fontWeight={400} value={symbol.MKTRate} />
            </Box>
            <Button
              variant='text'
              sx={{ p: 0, textDecoration: 'underline' }}
              startIcon={<AddBox />}
              onClick={() => setOpen(true)}
            >
              Add Trxn
            </Button>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextElement
              label='Market Value'
              value={symbol.MKTValue}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Port Qty'
              value={symbol.Portfolio}
              flex={1 / 3}
            />
            <TextElement
              label='DP Qty'
              value={symbol.DPhold}
              flex={1 / 3}
              align='right'
            />
          </Box>
          <HoldingActions
            symbol={symbol}
            close={() => onClose?.({}, 'backdropClick')}
          />
        </Stack>
      </Stack>
      <AddTransaction
        open={open}
        onClose={(e, reason) => {
          setOpen(false);
          onClose?.(e, reason);
        }}
        defaultSymbol={symbol.isin}
        action={ActionType.Add}
        detail={{
          Rate: symbol.MKTRate,
          Qty: symbol.Diff,
          BuySell: symbol.Portfolio > symbol.DPhold ? 'S' : 'B',
        }}
      />
    </>
  );

  return (
    <>
      <Drawer
        open={drawerOpen}
        {...rest}
        anchor='bottom'
        onClose={onClose}
        {...getDrawerProps()}
        PaperProps={{ sx: { p: 2 } }}
      >
        {content}
      </Drawer>
      <Dialog
        open={drawerOpen}
        onClose={onClose}
        {...getDialogProps()}
        PaperProps={{ sx: { p: { xs: 2, md: 3 }, width: '100%' } }}
      >
        {content}
      </Dialog>
    </>
  );
};
