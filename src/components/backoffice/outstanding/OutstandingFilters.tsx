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
import { sub } from 'date-fns';
import { StyledDatePicker } from 'components/StyledDatePicker';
import React from 'react';
import { OutstandingRequestExtended } from 'types/backoffice';
import { makeDate, makeString } from 'utils/date';
import { getDrawerProps } from 'utils/responsive';

type FilterProps = {
  filters: OutstandingRequestExtended;
  setFilters: React.Dispatch<React.SetStateAction<OutstandingRequestExtended>>;
};

export const OutstandingFilters = ({
  open = false,
  onClose,
  filters,
  setFilters,
  ...rest
}: DrawerProps & FilterProps) => {
  const [currentFilters, setCurrentFilters] = React.useState(filters);

  const options: {
    value: 'COMMODITY' | 'DERIVATIVE' | 'EQUITY';
    label: string;
  }[] = [
    { value: 'COMMODITY', label: 'Commodity' },
    { value: 'DERIVATIVE', label: 'Derivative' },
    // { value: 'EQUITY', label: 'Equity' },
  ];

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
          <Typography variant='body2'>Date Range</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <StyledDatePicker
              format='yyyy/MM/dd'
              maxDate={makeDate(currentFilters.to)}
              value={makeDate(currentFilters.from)}
              onChange={(value: Date | null) => {
                const newFromDate = value ? makeString(value) : makeString(new Date());
                setCurrentFilters((prev) => ({
                  ...prev,
                  from: newFromDate,
                }));
              }}
              onError={(e) => {
                setCurrentFilters((prev) => ({
                  ...prev,
                  from: makeString(sub(new Date(), { months: 1 })),
                }));
              }}
            />
            <StyledDatePicker
              format='yyyy/MM/dd'
              value={makeDate(currentFilters.to)}
              minDate={makeDate(currentFilters.from)}
              onChange={(value: Date | null) => {
                let newToDate = value ? makeString(value) : makeString(new Date());
                if(value as any == 'Invalid Date'){
                  newToDate = makeString(new Date());
                }
                setCurrentFilters((prev) => ({
                  ...prev,
                  to: newToDate,
                }));
              }}
              onError={(e) => {
                setCurrentFilters((prev) => ({
                  ...prev,
                  to: makeString(new Date()),
                }));
              }}
            />
          </Box>
        </Stack>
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
              overflow: 'hidden',
              position: { xs: 'initial', md: 'relative' },
              mt: 1.5,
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
