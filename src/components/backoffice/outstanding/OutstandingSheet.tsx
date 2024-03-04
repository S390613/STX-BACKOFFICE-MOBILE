import { Close } from '@mui/icons-material';
import {
  Box,
  Drawer,
  DrawerProps,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { TextElement } from 'components/TextElement';
import { OutstandingPosition } from 'types/backoffice';

type Props = { detail: OutstandingPosition };

export const OutstandingSheet = ({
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
        <Typography variant='h2'>{detail.scripname}</Typography>
        <IconButton onClick={(e) => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </Box>
      <Stack gap={2} my={2}>
        <Stack gap={2}>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              borderBottom: '1px dashed',
              borderColor: 'divider',
              pb: 2,
            }}
          >
            <TextElement label='Buy Qty' value={detail.bqty} flex={1 / 3} />
            <TextElement
              label='Avg Rate'
              value={detail.avgrate}
              flex={1 / 3}
              isCurrency
            />
            <TextElement
              label='Value'
              value={detail.val}
              align='right'
              flex={1 / 3}
              isCurrency
            />
          </Box>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              borderBottom: '1px dashed',
              borderColor: 'divider',
              pb: 2,
            }}
          >
            <TextElement label='Sell Qty' value={detail.sqty} flex={1 / 3} />
            <TextElement
              label='Exchange'
              value={detail.excd}
              flex={1 / 3}
              isNaN
            />
            <TextElement
              label=' Net Qty'
              value={detail.netQty}
              align='right'
              flex={1 / 3}
            />
          </Box>
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              borderBottom: '1px dashed',
              borderColor: 'divider',
              pb: 2,
            }}>
            <TextElement
              label='Contract'
              value={detail.contractname}
              flex={1 / 3}
              isNaN
            />
            <TextElement
              label='Realised P/L'
              value={detail.releasedPL}
              flex={1 / 3}
              isNaN
            />
            <TextElement
              label='Unrealised P/L'
              value={detail.unreleasedPL}
              flex={1 / 3}
              align='right'
              isNaN
            />
          </Box>
        </Stack>
      </Stack>
    </Drawer>
  );
};
