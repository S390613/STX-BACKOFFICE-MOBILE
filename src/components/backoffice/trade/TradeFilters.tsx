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
import React from 'react';
import { TradeConfirmationRequest } from 'types/backoffice';
import { makeDate, makeString } from 'utils/date';
import { getDrawerProps } from 'utils/responsive';
import { sub } from 'date-fns';

type FilterProps = {
  filters: TradeConfirmationRequest;
  setFilters: React.Dispatch<React.SetStateAction<TradeConfirmationRequest>>;
};

export const TradeFilters = ({
  open = false,
  onClose,
  filters,
  setFilters,
  ...rest
}: DrawerProps & FilterProps) => {
  const [currentFilters, setCurrentFilters] = React.useState(filters);
  const [error, setError] = React.useState<string | null>(null);

  const options: {
    value: TradeConfirmationRequest['Segment'];
    label: string;
  }[] = [
      { value: 'ALL', label: 'ALL' },
      { value: 'NSECM', label: 'NSECM' },
      { value: 'BSECM', label: 'BSECM' },
      { value: 'NSEFO', label: 'NSEFO' },
      { value: 'NSXFO', label: 'NSXFO' },
      { value: 'BSXFO', label: 'BSXFO' },
      { value: 'BSEFO', label: 'BSEFO' },
      { value: 'BCX', label: 'BCX' },
      { value: 'BCXCO', label: 'BCXCO' },
      { value: 'MCXFO', label: 'MCXFO' },
      { value: 'MCX', label: 'MCX' },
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
              maxDate={makeDate(currentFilters.ToDate)}
              value={makeDate(currentFilters.FromDate)}
              onChange={(value: Date | null) => {
                const newFromDate = value ? makeString(value) : makeString(new Date());
                setCurrentFilters((prev) => ({
                  ...prev,
                  FromDate: newFromDate,
                }));
              }}
              onError={() => {
                setCurrentFilters((prev) => ({
                  ...prev,
                  FromDate: makeString(sub(new Date(), { months: 1 })),
                }));
              }}
            />
            <StyledDatePicker
              format='yyyy/MM/dd'
              value={makeDate(currentFilters.ToDate)}
              minDate={makeDate(currentFilters.FromDate)}
              onChange={(value: Date | null) => {
                let newToDate = value ? makeString(value) : makeString(new Date());
                if (value as any == 'Invalid Date') {
                  newToDate = makeString(new Date());
                }
                setCurrentFilters((prev) => ({
                  ...prev,
                  ToDate: newToDate,
                }));
              }}
              onError={(e) => {
                setError(e)
                setCurrentFilters((prev) => ({
                  ...prev,
                  ToDate: makeString(new Date()),
                }));
              }}
            />
          </Box>
        </Stack>
        {/* <Stack gap={1}>
          <Typography variant='body2'>Segment</Typography>
          <SheetSelect
            value={currentFilters.Segment}
            onChange={(value) =>
              setCurrentFilters((prev) => ({
                ...prev,
                Segment: value,
              }))
            }
            label='Segment'
            options={options}
          />
        </Stack> */}
        <Button
          fullWidth
          variant='contained'
          onClick={(e) => {
            setFilters(currentFilters);
            onClose?.(e, 'backdropClick');
          }}
          disabled={error !== null}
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
