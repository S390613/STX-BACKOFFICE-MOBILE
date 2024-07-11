import { FormatListBulleted, GridView } from '@mui/icons-material';
import {
  Box,
  IconButton,
  Stack,
  Typography,
  Button
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { StyledDatePicker } from 'components/StyledDatePicker';
import { sub } from 'date-fns';
import React from 'react';
import { useSelector } from 'store';
import { PLReportRequest } from 'types/portfolio';
import { makeDate, makeString } from 'utils/date';
import { EquityReport } from './EquityReport'
import { FNOReport } from './FNOReport'
import { SaveAlt } from '@mui/icons-material';
import styles from './pl.module.css'
const tabs = [
  { id: '1', label: 'Equity', value: 'equity' },
  { id: '2', label: 'Futures & Options', value: 'fno' }
];

const StyledButton = styled(Button)(({ theme }) => ({
  color: theme.palette.text.secondary,
  border: 'none',
  minWidth: '0.88rem',
  textTransform: 'none',
  '&:hover': {
    background: theme.palette.primary.main,
    color: '#FFFFFF',
  },
}));

export const PLReport = () => {

  const { party } = useSelector((state) => state.auth);

  const authToken = useSelector((state) => state.auth.AuthToken);
  const secureToken = useSelector((state) => state.auth.SecureToken);

  const [filters, setFilters] = React.useState<PLReportRequest>({
    FromDate: makeString(sub(new Date(), { months: 1 })),
    ToDate: makeString(new Date()),
    Party: party,
  });

  const [selectedView, setSelectedView] = React.useState<'grid' | 'list'>(
    'list'
  );
  const [selectedTab, setSelectedTab] = React.useState<'equity' | 'fno'>(
    'equity'
  );

  const MarketInfoUtil = (selectedTab: string) => {
    switch (selectedTab) {
      case 'equity':
        return <EquityReport selectedView={selectedView} filters={filters} />;
      case 'fno':
        return <FNOReport selectedView={selectedView} filters={filters} />;
      default:
        return <EquityReport selectedView={selectedView} filters={filters} />;
    }
  };

  const downloadFnoReport = () => {
    const url = `${process.env.NEXT_PUBLIC_PORTFOLIO_SERVICE_URL}/getPnLFile`
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { 'authtoken': authToken } : { "securetoken": secureToken }),
      },
      body: JSON.stringify({
        "partyCode": filters.Party,
        "fromDate": filters.FromDate,
        "toDate": filters.ToDate
      }),
    };
    fetch(url, options)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.toLowerCase().includes('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
          return response.blob();
        } else {
          throw new Error('The response does not contain a Excel file');
        }
      })
      .then(blob => {
        const fileName = `PnLReport_${filters.Party}_${filters.FromDate}_to_${filters.ToDate}.xlsx`;
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', fileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch(() => console.error('An error occurred while downloading the Excel file'))
  }

  return (
    <Stack gap={2}>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant='h2'>P/L Report</Typography>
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
        </Box>
      </Box>
      <Stack direction={'row'} sx={{
        border: '1px solid #EBEBEB',
        borderRadius: '6px',
        gap: '10px',
        padding: '10px'
      }
      }>

        {tabs.map(({ id, label, value }: any) => {
          return (
            <StyledButton
              key={id}
              value={selectedTab}
              variant="outlined"
              size='large'
              onClick={() => {
                // navigate(to);
                setSelectedTab(value);
                setFilters({
                  FromDate: makeString(sub(new Date(), { months: 1 })),
                  ToDate: makeString(new Date()),
                  Party: party,
                })
              }}
              sx={{
                backgroundColor: selectedTab === value ? 'primary.main' : 'inherit',
                color: selectedTab === value ? '#FFFFFF' : 'inherit',
              }}
            >
              {label}
            </StyledButton>
          );
        })}
      </Stack>
      <Box>
        <Stack className={styles.summaryStack} gap={1}>
          <Stack direction={'row'} gap={3}>
            <Stack direction={'row'} gap={1} alignItems={'center'}
            >
              <Typography>From</Typography>
              <StyledDatePicker
                format='dd MMM yyyy'
                maxDate={makeDate(filters.ToDate)}
                value={makeDate(filters.FromDate)}
                onChange={(value: Date | null) => {
                  const newFromDate = value ? makeString(value) : makeString(new Date());
                  setFilters((prev) => ({
                    ...prev,
                    FromDate: newFromDate,
                  }));
                }}
                onError={() => {
                  setFilters((prev) => ({
                    ...prev,
                    FromDate: makeString(sub(new Date(), { months: 1 })),
                  }));
                }}
              />
            </Stack>
            <Stack direction={'row'} gap={1} alignItems={'center'}>
              <Typography>To</Typography>

              <StyledDatePicker
                format='dd MMM yyyy'
                value={makeDate(filters.ToDate)}
                minDate={makeDate(filters.FromDate)}
                onChange={(value: Date | null) => {
                  let newToDate = value ? makeString(value) : makeString(new Date());
                  if (value as any == 'Invalid Date') {
                    newToDate = makeString(new Date());
                  }
                  setFilters((prev) => ({
                    ...prev,
                    ToDate: newToDate,
                  }));
                }}
                onError={() => {
                  setFilters((prev) => ({
                    ...prev,
                    ToDate: makeString(new Date()),
                  }));
                }}
              />
            </Stack>
          </Stack>
          {
            selectedTab == 'fno' && (<Stack alignItems={'end'} >
              <Button
                startIcon={<SaveAlt />}
                onClick={() => { downloadFnoReport() }}
              >
                Download
              </Button>
            </Stack>)
          }
        </Stack>


      </Box >

      {
        MarketInfoUtil(selectedTab)
      }
    </Stack >
  );
};
