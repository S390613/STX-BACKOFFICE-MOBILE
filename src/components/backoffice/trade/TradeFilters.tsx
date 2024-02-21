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

  const options: {
    value: TradeConfirmationRequest['Segment'];
    label: string;
  }[] = [
      { value: 'ALL', label: 'ALL' },
      { value: 'EQUITY', label: 'EQUITY' },
      { value: 'FUTURE', label: 'FUTURE' },
      { value: 'CURRENCY', label: 'CURRENCY' },
      { value: 'MULTICOM', label: 'MULTICOM' },
      { value: 'NATIONALCOM', label: 'NATIONALCOM' },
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
              value={makeDate(currentFilters.FromDate)}
              onChange={(value: Date | null) => {
                if (value) {
                  setCurrentFilters((prev) => ({
                    ...prev,
                    FromDate: makeString(value),
                  }));
                }
              }}
            />
            <StyledDatePicker
              format='yyyy/MM/dd'
              value={makeDate(currentFilters.ToDate)}
              onChange={(value: Date | null) => {
                if (value) {
                  setCurrentFilters((prev) => ({
                    ...prev,
                    ToDate: makeString(value),
                  }));
                }
              }}
            />
          </Box>
        </Stack>
        <Stack gap={1}>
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
