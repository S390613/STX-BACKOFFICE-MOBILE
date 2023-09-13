import { Close } from '@mui/icons-material';
import {
  Box,
  Dialog,
  Drawer,
  DrawerProps,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { TextElement } from 'components/TextElement';
import { EquitySettlement } from 'types/backoffice';
import { getDialogProps, getDrawerProps } from 'utils/responsive';

type Props = { settlement: EquitySettlement };

export const EquitySheet = ({
  settlement,
  open = false,
  onClose,
  ...rest
}: DrawerProps & Props) => {
  const content = (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant='h2'>{settlement.sname}</Typography>
        <IconButton onClick={(e) => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </Box>
      <Stack gap={2} my={2}>
        <Paper sx={{ p: 1.5, bgcolor: 'background.secondary' }}>
          <Stack gap={2}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label='Net Qty'
                value={settlement.netqty}
                flex={1 / 3}
              />
              <TextElement
                label='Net Value'
                value={settlement.netvalue}
                flex={1 / 3}
                isCurrency
              />
              <TextElement
                label='STT'
                value={settlement.stt}
                align='right'
                flex={1 / 3}
                isCurrency
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextElement
                label='Avg Rate'
                value={settlement.avgrate}
                flex={1 / 3}
                isCurrency
              />
              <TextElement
                label='Trade Date'
                value={settlement.trdate}
                flex={1 / 3}
                isNaN
              />
              <Box flex={1 / 3}></Box>
            </Box>
          </Stack>
        </Paper>
        <Box
          sx={{
            display: 'flex',
            bgcolor: 'success.background',
            borderLeft: '2px solid',
            borderColor: 'success.main',
            borderRadius: '3px',
            p: 1.5,
          }}
        >
          <TextElement
            label='Buy Qty'
            value={settlement.pqty}
            isCurrency
            flex={1 / 3}
          />
          <TextElement
            label='Buy Value'
            value={settlement.pvalue}
            isCurrency
            flex={1 / 3}
          />
          <Box flex={1 / 3}></Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            bgcolor: 'error.background',
            borderLeft: '2px solid',
            borderColor: 'error.main',
            borderRadius: '3px',
            p: 1.5,
          }}
        >
          <TextElement
            label='Sell Qty'
            value={settlement.sqty}
            isCurrency
            flex={1 / 3}
          />
          <TextElement
            label='Sell Value'
            value={settlement.svalue}
            isCurrency
            flex={1 / 3}
          />
          <Box flex={1 / 3}></Box>
        </Box>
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
        PaperProps={{ sx: { p: 2 } }}
        {...getDrawerProps()}
      >
        {content}
      </Drawer>
      <Dialog
        open={open}
        onClose={onClose}
        PaperProps={{ sx: { p: 3, width: '100%' } }}
        {...getDialogProps()}
      >
        {content}
      </Dialog>
    </>
  );
};
