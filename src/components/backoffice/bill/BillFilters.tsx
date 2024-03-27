import { Close } from '@mui/icons-material';
import {
  Box,
  Button,
  Drawer,
  DrawerProps,
  GlobalStyles,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { SheetSelect } from 'components/SheetSelect';
import { StyledDatePicker } from 'components/StyledDatePicker';
import { differenceInMonths, sub, differenceInDays } from 'date-fns';
import React from 'react';
import { ClientLedgerRequest } from 'types/backoffice';
import { Segment } from 'types/common';
import { makeDate, makeString } from 'utils/date';
import { getDrawerProps } from 'utils/responsive';

type FilterProps = {
  filters: ClientLedgerRequest;
  setFilters: React.Dispatch<React.SetStateAction<ClientLedgerRequest>>;
};

export const BillFilters = ({
  open = false,
  onClose,
  filters,
  setFilters,
  ...rest
}: DrawerProps & FilterProps) => {
  const [currentFilters, setCurrentFilters] = React.useState(filters);

  const Content = () => (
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
              onError={() => {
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
                const newToDate = value ? makeString(value) : makeString(new Date());
                setCurrentFilters((prev) => ({
                  ...prev,
                  todate: newToDate,
                }));
              }}
              onError={() => {
                setCurrentFilters((prev) => ({
                  ...prev,
                  todate: makeString(new Date()),
                }));
              }}
            />
          </Box>
        </Stack>
        {/* <Stack gap={1} flex={1}>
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
        </Stack> */}
        <Button
          fullWidth
          variant='contained'
          onClick={(e) => {
            setFilters(currentFilters);
            onClose?.(e, 'backdropClick');
          }}
        >
          Apply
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
        <Content />
      </Drawer>
      <Box>
        <Drawer
          open={open}
          onClose={onClose}
          anchor='left'
          variant='persistent'
          sx={{
            flexShrink: 0,
            width: { xs: 0, md: 380 },
            display: { xs: 'none', md: 'block' },
          }}
          PaperProps={{
            sx: {
              overflow: 'hidden',
              position: { xs: 'initial', md: 'relative' },
              mt: 1.5,
              border: 'none',
            },
          }}
        >
          <Paper sx={{ p: 2 }}><Content /></Paper>
        </Drawer>
      </Box>
    </>
  );
};
