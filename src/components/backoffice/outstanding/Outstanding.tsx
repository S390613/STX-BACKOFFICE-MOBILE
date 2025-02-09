import { SaveAlt, FormatListBulleted, GridView, Close } from '@mui/icons-material';
import {
  Box, IconButton, Stack, Typography, Button,
  Snackbar, Alert, TextField, Drawer, useMediaQuery,
  Theme
} from '@mui/material';
import { FilterButton } from 'components/FilterButton';
import { StyledDatePicker } from 'components/StyledDatePicker'
import { Inner } from 'components/Inner';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import { sub, differenceInDays } from 'date-fns';
import React from 'react';
import { backofficeService } from 'services/backoffice';
import { useSelector } from 'store';
import { OutstandingRequestExtended } from 'types/backoffice';
import { makeString } from 'utils/date';
import { OutstandingCard } from './OutstandingCard';
import { OutstandingFilters } from './OutstandingFilters';
import { InfoButton } from '../ledger/InfoButton';

export const Outstanding = () => {
  const { party } = useSelector((state) => state.auth);
  const [open, setOpen] = React.useState<boolean>(false);
  const [filters, setFilters] = React.useState<OutstandingRequestExtended>({
    from: makeString(sub(new Date(), { months: 1 })),
    to: makeString(new Date()),
    party: party,
    segment: 'ALL',
  });
  const { data, isLoading, isError } =
    backofficeService.useOutstandingPositionQuery(
      {
        party: party,
        segment: 'ALL',
        fromDate: filters.from,
        toDate: filters.to,
      },
      {
        skip: !party,
      }
    );
  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'list'
  );
  const mdUp = useMediaQuery<Theme>((theme) => theme.breakpoints.up('md'));
  const [loading, setLoading] = React.useState<boolean>(false);
  const [downloadOpen, setDownloadOpen] = React.useState<boolean>(false);
  const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = React.useState<string>('');
  const [disableDownload, setDisableDownload] = React.useState<boolean>(false);
  const [showEmail, setShowEmail] = React.useState<boolean>(false);
  const [email, setUserEmail] = React.useState<string>('');
  const [alertSeverity, setAlertSeverity] = React.useState<'success' | 'error'>('success');
  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);
  const platform = useSelector((state) => state.auth.Platform);
  const [fromDate, setFromDate] = React.useState<Date>(sub(new Date(), { months: 1 }));
  const [toDate, setToDate] = React.useState<Date>(new Date());


  const alertMessage = (message: string, severity: 'success' | 'error') => {
    setAlertSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  }

  const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  const handleDownload = () => {
    const organizationName = process.env.NEXT_PUBLIC_ORGANIZATION_NAME;
    if (showEmail && email === '') {
      alertMessage("Please enter your email.", "error");
      setLoading(false);
      return;
    } else if (showEmail && email !== '') {
      const emailTrimmed = email.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const isSingleEmail = emailTrimmed.split(',').length === 1 && emailTrimmed.split(';').length === 1;
      if (!emailRegex.test(email) || !isSingleEmail) {
        alertMessage("Invalid email format or multiple emails detected. Please enter a single, valid email.", "error");
        setLoading(false);
        return;
      }
      alertMessage("Your request is being processed. You will receive an email with the Report.", "success");
      setLoading(false);
      setDownloadOpen(false);
      const url = organizationName === 'SMC' 
        ? 'https://backoffice.smcindiaonline.org/cls-bosmc-api/SmcBo/NotficationCenterOutstanding' 
        : 'https://backoffice.smcindiaonline.org/StxKartBackOffice/BoApi/NotficationCenterOutstanding';
      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { 'authtoken': authToken } : {"securetoken": secureToken}),
          ...platform && { 'platform': platform },
        },
        body: JSON.stringify({
          UserId: party,
          party: party,
          userEmail: emailTrimmed,
          segment: 'ALL',
          fromdate: makeString(fromDate),
          todate: makeString(toDate),
        }),
      };

      fetch(url, options)
        .then(response => {
          if (!response.ok) {
              console.error('response is not ok');
            alertMessage('An error occurred', 'error');
          }
        })
        .catch(() => console.error('An error occurred while downloading the PDF file'))
        .finally(() => {
          setLoading(false);
        });
    } else {
      setDownloadOpen(false);
      const url = organizationName === 'SMC' 
        ? 'https://backoffice.smcindiaonline.org/cls-bosmc-api/SmcBo/PdfOutstandingCls' 
        : 'https://backoffice.smcindiaonline.org/StxKartBackOffice/BoApi/PdfOutstandingCls';
      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { 'authtoken': authToken } : {"securetoken": secureToken}),
        },
        body: JSON.stringify({
          party: party,
          segment: 'ALL',
          fromdate: makeString(fromDate),
          todate: makeString(toDate),
        }),
      };

      fetch(url, options)
        .then(response => {
          if (!response.ok) {
            alertMessage('Failed to download the file. Please try again later.', 'error');
          }
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.toLowerCase().includes('application/octet-stream')) {
            return response.blob();
          } else {
            alertMessage('Failed to download the file. Please try again later.', 'error');
          }
        })
        .then(blob => {
          if (blob) {
            const fileName = `${filters.party}-outstanding-report-${new Date().getTime()}.pdf`;
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
          }
        })
        .catch(() => alertMessage('Failed to download the file. Please try again later.', 'error'))
        .finally(() => setLoading(false));
    }
  };

  return (
    <Stack gap={2}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>Outstanding Positions</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton
            sx={{
              p: 1,
              borderRadius: '4px',
              ...(selectedView === 'grid' && {
                color: 'text.primary',
                backgroundColor: 'background.light',
              }),
            }}
            onClick={() => setSelectedView('grid')}
          >
            <GridView />
          </IconButton>
          <IconButton
            sx={{
              p: 1,
              borderRadius: '4px',
              ...(selectedView === 'list' && {
                color: 'text.primary',
                backgroundColor: 'background.light',
              }),
            }}
            onClick={() => setSelectedView('list')}
          >
            <FormatListBulleted />
          </IconButton>
          <FilterButton onClick={() => setOpen((prev) => !prev)} />
        </Box>
      </Box>
      <FilterButton
        withText
        onClick={() => setOpen(true)}
        sx={{ display: { xs: 'flex', md: 'none' } }}
      />
      <Box sx={{ display: 'flex', gap: 2 }}>
        <OutstandingFilters
          open={open}
          onClose={() => setOpen(false)}
          filters={filters}
          setFilters={setFilters}
        />
        <Inner open={open}>
          {isLoading ? (
            <Loading />
          ) : isError ? (
            <Error />
          ) : data?.data?.length === 0 ? (
            <NoData />
          ) : (
            <Stack
              direction='column'
              gap={2}
              flexWrap='wrap'
              mt={1.5}
            >
              <Button
                startIcon={<SaveAlt />}
                onClick={() => { setDownloadOpen(true); setShowEmail(false); setUserEmail(''); }}
                sx={{ marginLeft: 'auto' }}
              >
                Download
              </Button>
              <Stack direction='row' gap={2} flexWrap='wrap' mt={1.5}>
                {data?.data?.map((d) => (
                  <OutstandingCard
                    key={`${[d.contractname, d.scrip].join(';')}`}
                    detail={d}
                    filtersOpen={open}
                    fullWidth={selectedView === 'list'}
                  />
                ))}
                <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={handleClose}>
                  <Alert onClose={handleClose} severity={alertSeverity} sx={{ width: '100%' }}>
                    {snackbarMessage}
                  </Alert>
                </Snackbar>
              </Stack>
            </Stack>
          )}
        </Inner>
      </Box>
      <Drawer
        anchor={mdUp ? 'right' : 'bottom'}
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        PaperProps={{
          sx: { width: mdUp ? '40%' : '100%', p: 2, bgcolor: 'background.default', zIndex: (theme) => theme.zIndex.drawer - 1 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 2,
          }}
        >
          <h2>Select Date</h2>
          <IconButton onClick={() => setDownloadOpen(false)}>
            <Close />
          </IconButton>
        </Box>
        <Stack gap={2}>
          <Typography style={{ marginTop: '10px' }} variant='body2'>Date Range</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <StyledDatePicker
              format='yyyy/MM/dd'
              value={fromDate}
              // minDate={sub(new Date(), { years: 1 })}
              maxDate={toDate}
              onChange={(value: Date | null) => {
                if (value && differenceInDays(toDate, value) < 60 && differenceInDays(new Date(), value) >= 0) {
                  setDisableDownload(false);
                  setShowEmail(false);
                  setFromDate(value);
                } else {
                  if (value as any == 'Invalid Date') {
                    setDisableDownload(true);
                    setShowEmail(false);
                    alertMessage("Invalid date", "error");
                  }
                  else if (differenceInDays(new Date(), value as Date) < 0) {
                    setDisableDownload(true);
                    setShowEmail(false);
                    alertMessage("Cannot select a future date as from date.", "error");
                  } else if (differenceInDays(toDate, value as Date) > 60 && differenceInDays(toDate, value as Date) < 360) {
                    setFromDate(value as Date);
                    setShowEmail(true);
                    setDisableDownload(false);
                  }
                  else if (differenceInDays(toDate, value as Date) >= 360) {
                    setDisableDownload(true);
                    setShowEmail(false);
                    alertMessage("Cannot select date range greater than 360 days.", "error");
                  }
                }
              }}
            />
            <StyledDatePicker
              format='yyyy/MM/dd'
              value={toDate}
              minDate={fromDate}
              maxDate={new Date()}
              onChange={(value: Date | null) => {
                if (value as any == 'Invalid Date') {
                  value = new Date();
                }
                if (value && differenceInDays(value, fromDate) < 60 && differenceInDays(value, fromDate) >= 0) {
                  setToDate(value);
                  setDisableDownload(false);
                  setShowEmail(false);
                } else {
                  if (differenceInDays(value as Date, fromDate) < 0) {
                    setDisableDownload(true);
                    setShowEmail(false);
                    alertMessage("To date cannot be before from date.", "error");
                  } else if (differenceInDays(value as Date, fromDate) > 60 && differenceInDays(value as Date, fromDate) < 360) {
                    setToDate(value as Date);
                    setDisableDownload(false);
                    setShowEmail(true);
                  }
                  else if (differenceInDays(value as Date, fromDate) >= 360) {
                    setDisableDownload(true);
                    setShowEmail(false);
                    alertMessage("Cannot select date range greater than 360 days.", "error");
                  }
                }
              }}
            />
          </Box>
          {
            showEmail && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Enter your email
                  <InfoButton />
                </Typography>
                <TextField
                  fullWidth
                  label="Email"
                  variant="outlined"
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              </Box>
            )
          }
        </Stack>
        <Button
          variant="contained"
          color="primary"
          onClick={() => { setLoading(true); handleDownload(); }}
          fullWidth
          sx={{ marginTop: 2 }}
          disabled={disableDownload}
        >
          Download
        </Button>
      </Drawer>
    </Stack>
  );
};
