import { Close } from '@mui/icons-material';
import {
  Box,
  Button,
  Drawer,
  DrawerProps,
  FormControlLabel,
  GlobalStyles,
  IconButton,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Theme,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { SheetSelect } from 'components/SheetSelect';
import { StyledDatePicker } from 'components/StyledDatePicker';
import { differenceInMonths, sub, differenceInDays } from 'date-fns';
import React from 'react';
import { backofficeService } from 'services/backoffice';
import { ClientLedgerRequest } from 'types/backoffice';
import { Segment } from 'types/common';
import { makeDate, makeString } from 'utils/date';
import { getDrawerProps } from 'utils/responsive';

type FilterProps = {
  filters: ClientLedgerRequest;
  show: 'mtf' | 'normal' | 'both';
  setFilters: React.Dispatch<React.SetStateAction<ClientLedgerRequest>>;
};

export const TransactionsFilters = ({
  open = false,
  onClose,
  filters,
  show,
  setFilters,
  ...rest
}: DrawerProps & FilterProps) => {
  const [currentFilters, setCurrentFilters] = React.useState(filters);
  const mdUp = useMediaQuery<Theme>((theme) => theme.breakpoints.up('md'));

  const { isFetching: isMtfFetching } = backofficeService.useClientLedgerQuery({
    ...filters,
  });
  const { isFetching: isNormalFetching } =
    backofficeService.useClientLedgerQuery({ ...filters });

  const fetching =
    (show === 'mtf' && isMtfFetching) ||
    (show === 'normal' && isNormalFetching) ||
    (show === 'both' && (isMtfFetching || isNormalFetching));

  const content = (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>Filters</Typography>
        <IconButton
          onClick={(e) => onClose?.(e, 'backdropClick')}
          sx={{ display: 'block' }}
        >
          <Close />
        </IconButton>
      </Box>
      <Stack gap={3} mt={1}>
        <Stack gap={1}>
          <Typography variant='body2'>Periodicity</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              fullWidth
              onClick={() =>
                setCurrentFilters((prev) => ({
                  ...prev,
                  fromdate: makeString(sub(new Date(), { months: 1 })),
                  todate: makeString(new Date()),
                }))
              }
              variant={
                differenceInMonths(
                  makeDate(currentFilters.todate),
                  makeDate(currentFilters.fromdate)
                ) === 1
                  ? 'contained'
                  : 'outlined'
              }
            >
              1 Month
            </Button>
            <Button
              fullWidth
              onClick={() =>
                setCurrentFilters((prev) => ({
                  ...prev,
                  fromdate: makeString(sub(new Date(), { months: 3 })),
                  todate: makeString(new Date()),
                }))
              }
              variant={
                differenceInMonths(
                  makeDate(currentFilters.todate),
                  makeDate(currentFilters.fromdate)
                ) === 3
                  ? 'contained'
                  : 'outlined'
              }
            >
              3 Month
            </Button>
            <Button
              fullWidth
              onClick={() =>
                setCurrentFilters((prev) => ({
                  ...prev,
                  fromdate: makeString(sub(new Date(), { months: 6 })),
                  todate: makeString(new Date()),
                }))
              }
              variant={
                differenceInMonths(
                  makeDate(currentFilters.todate),
                  makeDate(currentFilters.fromdate)
                ) === 6
                  ? 'contained'
                  : 'outlined'
              }
            >
              6 Month
            </Button>
          </Box>
        </Stack>
        <Stack gap={1}>
          <Typography variant='body2'>Date Range</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <StyledDatePicker
              format='yyyy/MM/dd'
              maxDate={makeDate(currentFilters.todate)}
              value={makeDate(currentFilters.fromdate)}
              onChange={(value: Date | null) => {
                const newFromDate = value ? makeString(value) : makeString(new Date());
                setCurrentFilters((prev) => ({
                  ...prev,
                  fromdate: newFromDate,
                }));
              }}
              onError={(e) => {
                setCurrentFilters((prev) => ({
                  ...prev,
                  fromdate: makeString(sub(new Date(), { months: 1 })),
                }));
              }}
            />
            <StyledDatePicker
              format='yyyy/MM/dd'
              value={makeDate(currentFilters.todate)}
              minDate={makeDate(currentFilters.fromdate)}
              onChange={(value: Date | null) => {
                let newToDate = value ? makeString(value) : makeString(new Date());
                if(value as any == 'Invalid Date'){
                  newToDate = makeString(new Date());
                }
                setCurrentFilters((prev) => ({
                  ...prev,
                  todate: newToDate,
                }));
              }}
              onError={(e) => {
                setCurrentFilters((prev) => ({
                  ...prev,
                  todate: makeString(new Date()),
                }));
              }}
            />
          </Box>
        </Stack>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Stack gap={1} flex={1}>
            <Typography variant='body2'>Segment</Typography>
            <SheetSelect
              value={currentFilters.seg}
              onChange={(value) =>
                setCurrentFilters((prev) => ({
                  ...prev,
                  seg: value,
                }))
              }
              label='Segment'
              options={Object.entries(Segment).map(([exchange, value]) => ({
                label: exchange.split('_').join(' '),
                value,
              }))}
            />
          </Stack>
          {/* <Stack gap={1} flex={1}>
            <Typography variant='body2'>Exchange</Typography>
            <SheetSelect
              value={currentFilters.excd}
              onChange={(value) =>
                setCurrentFilters((prev) => ({
                  ...prev,
                  excd: value,
                }))
              }
              label='Exchange'
              options={Object.entries(Exchange).map(([exchange, value]) => ({
                label: exchange.split('_').join(' '),
                value,
              }))}
            />
          </Stack> */}
        </Box>
        {/* <Box sx={{ display: 'flex', gap: 1 }}>
          <Stack gap={1} flex={1}>
            <Typography variant='body2'>Combined</Typography>
            <SheetSelect
              value={currentFilters.combinedon}
              onChange={(value) =>
                setCurrentFilters((prev) => ({
                  ...prev,
                  combinedon: value,
                }))
              }
              label='Combined'
              options={Object.entries(Combined).map(([exchange, value]) => ({
                label: exchange.split('_').join(' '),
                value,
              }))}
            />
          </Stack>
          <Stack gap={1} flex={1}>
            <Typography variant='body2'>Filter On</Typography>
            <SheetSelect
              value={currentFilters.filteron}
              onChange={(value) =>
                setCurrentFilters((prev) => ({
                  ...prev,
                  filteron: value,
                }))
              }
              label='Filter On'
              options={Object.entries(Filter).map(([exchange, value]) => ({
                label: exchange.split('_').join(' '),
                value,
              }))}
            />
          </Stack>
        </Box> */}
        <Button
          fullWidth
          variant='contained'
          onClick={(e) => {
            setFilters(currentFilters);
            if (!mdUp) onClose?.(e, 'backdropClick');
          }}
          disabled={fetching || differenceInDays(makeDate(currentFilters.todate), makeDate(currentFilters.fromdate)) < 0}
        >
          {fetching ? 'Applying' : 'Apply'}
        </Button>
      </Stack>
    </>
  );

  return (
    <>
      <GlobalStyles
        styles={{
          body: {
            overflow: 'unset !important',
          },
        }}
      />
      <Drawer
        open={open}
        onClose={onClose}
        anchor='bottom'
        PaperProps={{ sx: { p: 2 } }}
        {...rest}
        {...getDrawerProps()}
      >
        {content}
      </Drawer>
      <Box>
        <Drawer
          open={open}
          onClose={onClose}
          anchor='left'
          variant='persistent'
          sx={{
            position: 'sticky',
            top: 60,
            left: 0,
            flexShrink: 0,
            width: { xs: 0, md: 380 },
            display: { xs: 'none', md: 'block' },
          }}
          PaperProps={{
            sx: {
              position: 'relative',
              mt: 1.5,
              overflow: 'hidden',
              border: 'none',
            },
          }}
        >
          <Paper sx={{ p: 2 }}>{content}</Paper>
        </Drawer>
      </Box>
    </>
  );
};
