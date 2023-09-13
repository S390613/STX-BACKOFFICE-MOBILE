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
import { Loading } from 'components/states/Loading';
import { backofficeService } from 'services/backoffice';
import { useSelector } from 'store';
import { MyHolding } from 'types/backoffice';
import { N } from 'utils/number';
import { getDialogProps, getDrawerProps } from 'utils/responsive';

type SymbolProps = { holding: MyHolding };

export const HoldingSheet = ({
  holding,
  open = false,
  onClose,
  ...rest
}: DrawerProps & SymbolProps) => {
  const { party } = useSelector((state) => state.auth);
  const { data, isLoading } = backofficeService.useHoldingDetailsQuery(
    {
      Party: party,
      Secu: holding.secu,
    },
    { skip: !open || !party }
  );

  const content = (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant='h2'>{holding.sname}</Typography>
        <IconButton onClick={(e) => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </Box>
      <Stack gap={2}>
        <Stack
          sx={{
            bgcolor: 'background.light',
            p: 1.5,
            display: 'flex',
            mt: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Stack flex={1}>
              <TextElement label='Qty' value={holding.qty} direction='row' />
              <TextElement
                label='Rate'
                value={holding.rate}
                isCurrency
                direction='row'
              />
            </Stack>
            <Stack
              flex={1}
              alignItems='center'
              gap={0.5}
              sx={{ borderLeft: '1px dashed', borderColor: 'divider' }}
            >
              <Typography color='primary.main' variant='h2'>
                {N(holding.netvalue).format()}
              </Typography>
              <Typography color='text.secondary' variant='body2'>
                Total Value
              </Typography>
            </Stack>
            <Box></Box>
          </Box>
        </Stack>
        <Stack>
          {isLoading ? (
            <Loading />
          ) : (
            <>
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  borderBottom: '1px dashed',
                  borderColor: 'divider',
                  pb: 1,
                  mb: 1,
                }}
              >
                <TextElement
                  label='Pending Qty NSE'
                  value={data?.data?.[0]?.nsependqty}
                  flex={1 / 3}
                />
                <TextElement
                  label='Pending Qty BSE'
                  value={data?.data?.[0]?.bsependqty}
                  flex={1 / 3}
                />
                <TextElement
                  label='DP Holding'
                  value={data?.data?.[0]?.dpQty}
                  flex={1 / 3}
                  align='right'
                />
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  borderBottom: '1px dashed',
                  borderColor: 'divider',
                  pb: 1,
                  mb: 1,
                }}
              >
                <TextElement
                  label='On Behalf'
                  value={data?.data?.[0]?.Onbehalf}
                  flex={1 / 3}
                />
                <TextElement
                  label='Margin Commit'
                  value={data?.data?.[0]?.margin}
                  flex={1 / 3}
                />
                <TextElement
                  label='Shortage'
                  value={data?.data?.[0]?.shortage}
                  flex={1 / 3}
                  align='right'
                />
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextElement
                  label='Sec. Code'
                  value={data?.data?.[0]?.Secu}
                  flex={1 / 3}
                  isNaN
                />
                <TextElement
                  label='ISIN'
                  value={data?.data?.[0]?.ISIN}
                  flex={1 / 3}
                  isNaN
                />
              </Box>
            </>
          )}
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
        PaperProps={{ sx: { p: 2 } }}
        {...getDrawerProps()}
      >
        {content}
      </Drawer>
      <Dialog
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: { width: '100%', p: 3 },
        }}
        {...getDialogProps()}
      >
        {content}
      </Dialog>
    </>
  );
};
