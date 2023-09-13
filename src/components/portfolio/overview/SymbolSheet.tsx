import { Close } from '@mui/icons-material';
import {
  Box,
  Dialog,
  Drawer,
  DrawerProps,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { TextElement } from 'components/TextElement';
import { Holding } from 'types/portfolio';
import { getDialogProps, getDrawerProps } from 'utils/responsive';
import { HoldingActions } from '../HoldingActions';

type SymbolProps = { symbol: Holding };

export const SymbolSheet = ({
  open = false,
  symbol,
  onClose,
  ...rest
}: DrawerProps & SymbolProps) => {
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
      <Stack gap={2} mt={4}>
        <Stack gap={2}>
          <Stack
            gap={2}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: '4px',
              p: 2,
            }}
          >
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement label='QTY' value={symbol.Holding} flex={1 / 2} />
              <TextElement
                label='Average Price'
                value={symbol.AVGRate}
                flex={1 / 2}
                align='right'
                isCurrency
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label={"Day's P&L"}
                value={symbol.Gain}
                color={
                  symbol.Gain > 0
                    ? 'success.main'
                    : symbol.Gain < 0
                    ? 'error.main'
                    : 'text.primary'
                }
                isCurrency
                bracketValue={`(${symbol.DayPerChange}%)`}
                flex={1 / 2}
              />
              <TextElement
                label={'Overall P&L'}
                value={symbol.Unrealise}
                color={
                  symbol.Unrealise > 0
                    ? 'success.main'
                    : symbol.Unrealise < 0
                    ? 'error.main'
                    : 'text.primary'
                }
                isCurrency
                bracketValue={`(${symbol.OverAllperchange}%)`}
                flex={1 / 2}
                align='right'
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label='Market Value'
                value={symbol.MKTValue}
                flex={1 / 2}
                isCurrency
              />
              <TextElement
                label='Holding Value'
                value={symbol.HoldVal}
                flex={1 / 2}
                align='right'
                isCurrency
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label='Last trade price'
                value={symbol.MKTRate}
                flex={1 / 2}
                isLTP
              />
              <TextElement
                label='Close price'
                value={symbol.CloseRate}
                flex={1 / 2}
                isCurrency
                align='right'
              />
            </Box>
          </Stack>
          <HoldingActions
            symbol={symbol}
            close={() => onClose?.({}, 'backdropClick')}
          />
        </Stack>
      </Stack>
    </>
  );
  return (
    <>
      <Drawer
        {...rest}
        open={open}
        anchor='bottom'
        onClose={onClose}
        {...getDrawerProps()}
        PaperProps={{ sx: { p: 2 } }}
      >
        {content}
      </Drawer>
      <Dialog
        open={open}
        onClose={onClose}
        {...getDialogProps()}
        PaperProps={{ sx: { p: { xs: 2, md: 3 }, width: '100%' } }}
      >
        {content}
      </Dialog>
    </>
  );
};
