import { ArrowRight, Close, Search } from '@mui/icons-material';
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  Drawer,
  DrawerProps,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { StyledDatePicker } from 'components/StyledDatePicker';
import { NoData } from 'components/states/NoData';
import { isFuture } from 'date-fns';
import { Form, FormikProvider, useFormik } from 'formik';
import { useLivePrices } from 'hooks/feed';
import React from 'react';
import { toast } from 'react-hot-toast';
import { portfolioService } from 'services/portfolio';
import { solrService } from 'services/search';
import { useSelector } from 'store';
import { SearchIllustration } from 'svgs/SearchIllustration';
import { WithSMC } from 'types';
import { SearchResult, Source } from 'types/feed';
import { ActionType, AddTransactionRequest, Holding } from 'types/portfolio';
import { makeDate, makeString } from 'utils/date';
import { handleError } from 'utils/error';
import { N } from 'utils/number';
import { makeSearch } from 'utils/request';
import { getDialogProps, getDrawerProps } from 'utils/responsive';
import { PortfolioTabs } from './PortfolioTabs';

type Props = {
  defaultSymbol?: string;
  action: ActionType.Add | ActionType.Update;
  detail?: Partial<AddTransactionRequest>;
};

export const AddTransaction = ({
  open = false,
  onClose,
  action,
  detail,
  defaultSymbol,
  ...rest
}: DrawerProps & Props) => {
  const { party } = useSelector((state) => state.auth);
  const [addTransaction] = portfolioService.useAddTransactionMutation();

  const [view, setView] = React.useState<'select' | 'form'>('select');
  const [selectedSymbol, setSelectedSymbol] = React.useState<SearchResult>();
  const [selectedHolding, setSelectedHolding] = React.useState<Holding>();
  const [searchValue, setSearchValue] = React.useState<string>('');

  const { data: searchResult } = solrService.useGlobalSearchQuery(
    makeSearch(searchValue),
    {
      skip: !open || !searchValue,
    }
  );

  const result = useLivePrices(
    selectedSymbol?.ISIN_code_s
      ? [{ ISIN: selectedSymbol.ISIN_code_s }]
      : selectedHolding?.ISIN
      ? [{ ISIN: selectedHolding.ISIN }]
      : []
  );

  const formik = useFormik<AddTransactionRequest>({
    initialValues: {
      Action: action,
      BuySell: 'B',
      Party: party,
      Qty: 0,
      Rate: 0,
      Stt: 0,
      Taxes: 0,
      Scrip: selectedHolding?.ISIN || selectedSymbol?.ISIN_code_s || '',
      rowid: '',
      Seg: 'NSE',
      Source: Source.mWeb,
      TrDate: makeString(new Date()),
      WithSMC: WithSMC.NON_SMC,
      ...detail,
    },
    async onSubmit(values, helpers) {
      helpers.setSubmitting(true);
      try {
        // frontend validation
        if (values.Qty <= 0) throw new Error('Invalid Qty!');
        if (values.Rate <= 0) throw new Error('Invalid Rate!');
        if (values.Scrip === '') throw new Error('No smybol selected!');
        if (isFuture(makeDate(values.TrDate))) throw new Error('Invalid Date!');

        // sending api call
        const response = await addTransaction({
          ...values,
          Qty: +values.Qty,
          Rate: +values.Rate,
          Stt: +values.Stt,
          Taxes: +values.Taxes,
        }).unwrap();

        // backend validation
        if (response.RespCode !== 200)
          throw new Error(response.RespMsg || 'Unknown Error Occurred!');

        // success handling
        if (action === ActionType.Add) {
          toast.success('Added transaction successfully!');
        } else {
          toast.success('Edited transaction successfully!');
        }
        onClose?.({}, 'backdropClick');
      } catch (error) {
        handleError(error);
      } finally {
        helpers.setSubmitting(false);
      }
    },
    enableReinitialize: true,
  });

  const { data: holdingResult } = portfolioService.usePortfolioDetailsQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: WithSMC.ALL,
    },
    { skip: !party }
  );

  React.useEffect(() => {
    if (!defaultSymbol && open) {
      setSelectedSymbol(undefined);
      setSelectedHolding(undefined);
      setView('select');
    } else if (defaultSymbol) {
      const holding = holdingResult?.data?.find(
        (hold) => hold.ISIN === defaultSymbol
      );
      setSelectedHolding(holding);
      setView('form');
    }
  }, [defaultSymbol, holdingResult, open]);

  const form = (
    <FormikProvider value={formik}>
      <Form>
        <Stack sx={{ px: 2, pb: 2, gap: 2 }}>
          <Paper
            sx={{
              bgcolor: 'background.secondary',
              p: 1.5,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
            onClick={() => setView('select')}
          >
            <Stack>
              <Typography
                variant='subtitle1'
                color={
                  Boolean(
                    selectedSymbol?.Ticker_t || selectedHolding?.NSESymbol
                  )
                    ? 'text.primary'
                    : 'text.secondary'
                }
              >
                {selectedSymbol?.Ticker_t ||
                  selectedHolding?.NSESymbol ||
                  'No symbol selected'}
              </Typography>
              {result?.[0] && (
                <Typography
                  variant='subtitle2'
                  color={
                    +(result?.[0]?.DayPerChange || '0') > 0
                      ? 'success.main'
                      : +(result?.[0]?.DayPerChange || '0') < 0
                      ? 'error.main'
                      : 'text.primary'
                  }
                >
                  {N(result?.[0]?.CloseRate).format()} (
                  {N(result?.[0]?.DayPerChange).format(true)}%)
                </Typography>
              )}
            </Stack>
            <ArrowRight sx={{ display: { xs: 'block', md: 'none' } }} />
          </Paper>
          <Box
            sx={{
              p: 1.5,
              display: 'flex',
              gap: 2,
              bgcolor: 'primary.background',
            }}
          >
            <Typography variant='body1' color='text.secondary'>
              Portfolio
            </Typography>
            <Typography
              variant='subtitle1'
              color='text.primary'
              lineHeight={1.5}
            >
              NON - SMC
            </Typography>
          </Box>
          <Stack gap={1}>
            <Typography variant='body2'>Type</Typography>
            <RadioGroup
              row
              value={formik.values.BuySell}
              onChange={(_, value) => formik.setFieldValue('BuySell', value)}
            >
              <FormControlLabel value='B' control={<Radio />} label='Buy' />
              <FormControlLabel value='S' control={<Radio />} label='Sell' />
            </RadioGroup>
          </Stack>
          <Stack gap={1}>
            <Typography variant='body2'>Date</Typography>
            <StyledDatePicker
              format='yyyy/MM/dd'
              disableFuture
              value={makeDate(formik.values.TrDate)}
              onChange={(value: Date | null) => {
                if (value) {
                  formik.setFieldValue('TrDate', makeString(value));
                }
              }}
            />
          </Stack>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Stack gap={1} flex={1}>
              <Typography variant='body2'>Price</Typography>
              <TextField {...formik.getFieldProps('Rate')} />
            </Stack>
            <Stack gap={1} flex={1}>
              <Typography variant='body2'>Qty</Typography>
              <TextField {...formik.getFieldProps('Qty')} />
            </Stack>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Stack gap={1} flex={1}>
              <Typography variant='body2'>Stt</Typography>
              <TextField {...formik.getFieldProps('Stt')} />
            </Stack>
            <Stack gap={1} flex={1}>
              <Typography variant='body2'>Taxes</Typography>
              <TextField {...formik.getFieldProps('Taxes')} />
            </Stack>
          </Box>
          <Button
            disabled={formik.isSubmitting}
            fullWidth
            type='submit'
            variant='contained'
          >
            {formik.isSubmitting ? <CircularProgress /> : 'Save'}
          </Button>
        </Stack>
      </Form>
    </FormikProvider>
  );

  const search = (
    <Stack sx={{ gap: 1 }}>
      <Box
        sx={{
          display: 'flex',
          gap: 0.5,
          position: 'sticky',
          top: 0,
          left: 0,
          bgcolor: 'background.paper',
          p: 2,
        }}
      >
        <TextField
          variant='filled'
          fullWidth
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder='Search holdings...'
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <Search fontSize='small' />
              </InputAdornment>
            ),
          }}
        />
        <Button
          sx={{ display: { xs: 'block', md: 'none' } }}
          onClick={(e) => {
            if (selectedSymbol) {
              setView('form');
            } else {
              onClose?.(e, 'backdropClick');
            }
          }}
        >
          Cancel
        </Button>
      </Box>
      {searchValue === '' ? (
        <Box
          sx={{
            height: { xs: 'calc(100vh - 130px)', md: 300 },
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Stack alignItems='center' maxWidth='280px' gap={2}>
            <SearchIllustration />
            <Typography color='text.secondary' align='center'>
              Please enter stock&apos;s name or company&apos;s name to search
              holdings
            </Typography>
          </Stack>
        </Box>
      ) : searchResult?.response?.docs?.length === 0 ? (
        <NoData sx={{ height: { xs: 'calc(100vh - 130px)', md: 300 } }} />
      ) : (
        searchResult?.response?.docs?.map((holding, i) => (
          <Box
            key={`${holding.Sid_s}.${i}`}
            sx={{
              py: 0.5,
              px: 2,
              cursor: 'pointer',
              bgcolor:
                selectedSymbol?.Sid_s === holding.Sid_s
                  ? 'primary.background'
                  : 'background.paper',
            }}
            onClick={() => {
              setSelectedSymbol(holding);
              setSelectedHolding(undefined);
              setView('form');
            }}
          >
            <Typography variant='subtitle2'>
              {holding.Ticker_t}
              <Chip
                label={holding._Exch_s}
                color='primary'
                size='small'
                sx={{ ml: 1 }}
              />
            </Typography>
            <Typography variant='body2'>{holding.CompName_t}</Typography>
          </Box>
        ))
      )}
    </Stack>
  );

  return (
    <>
      <Drawer
        open={open}
        anchor='bottom'
        onClose={onClose}
        {...rest}
        PaperProps={{
          sx: {
            height: view === 'form' ? 'inherit' : '100%',
          },
        }}
        {...getDrawerProps()}
      >
        {view === 'form' ? (
          <>
            <Box
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant='h2'>
                {action === ActionType.Update ? 'Edit' : 'Add'} Transaction
              </Typography>
              <IconButton onClick={(e) => onClose?.(e, 'backdropClick')}>
                <Close />
              </IconButton>
            </Box>
            {form}
          </>
        ) : (
          search
        )}
      </Drawer>
      <Dialog
        open={open}
        fullScreen
        {...getDialogProps()}
        PaperProps={{ sx: { bgcolor: 'background.default' } }}
      >
        <PortfolioTabs />
        <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', py: 1 }}>
          <Container>
            <Breadcrumbs>
              <Typography
                color='text.primary'
                sx={{ cursor: 'pointer' }}
                onClick={(e) => {
                  onClose?.(e, 'backdropClick');
                  close();
                }}
              >
                Portfolio
              </Typography>
              <Typography>
                {action === ActionType.Update ? 'Edit' : 'Add'} Transaction
              </Typography>
            </Breadcrumbs>
          </Container>
        </Box>
        <Container sx={{ my: 3 }}>
          <Typography variant='h1' mb={3}>
            {action === ActionType.Update ? 'Edit' : 'Add'} Transaction
          </Typography>
          <Box sx={{ display: 'flex' }}>
            <Paper
              sx={{
                width: 350,
                maxHeight: { xs: 'auto', md: 480 },
                overflow: 'scroll',
              }}
            >
              {search}
            </Paper>
            <Box flex={1}>{form}</Box>
          </Box>
        </Container>
      </Dialog>
    </>
  );
};
