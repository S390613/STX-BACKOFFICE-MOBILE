import { Box, Paper, Stack, Typography } from '@mui/material';
import { StyledTab } from 'components/StyledTab';
import { CustomBar } from 'components/charts/CustomBar';
import { Doughnut } from 'components/charts/Doughnut';
import { useLivePrices } from 'hooks/feed';
import React from 'react';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { WithSMC } from 'types';
import { makeString } from 'utils/date';

type Props = { type: WithSMC };

const SHOW_AMOUNT = 4;
const MOVER_SHAKER_AMOUNT = 5;

export const Analysis = ({ type }: Props) => {
  const [scan, setScan] = React.useState<'stock' | 'sector'>('stock');
  const [movers, setMovers] = React.useState<'today' | 'overall'>('today');

  const { party } = useSelector((state) => state.auth);
  const { data, isLoading } = portfolioService.usePortfolioDetailsQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: type,
    },
    { skip: !type || !party }
  );

  const holdings = useLivePrices(data?.data);

  const sortedData = [...(holdings || [])];
  sortedData?.sort((a, b) => b.MKTValue - a.MKTValue);

  const others = sortedData.slice(SHOW_AMOUNT - 1).reduce(
    (prev, curr) => {
      return {
        ...prev,
        value: prev.value + curr.MKTValue,
      };
    },
    { label: 'Other', value: 0 }
  );

  const labels =
    sortedData
      ?.slice(0, SHOW_AMOUNT)
      ?.map((val) => val.Name)
      ?.concat([others.label]) || [];
  const values =
    sortedData
      ?.slice(0, SHOW_AMOUNT)
      ?.map((val) => val.MKTValue.toString())
      ?.concat([others.value.toString()]) || [];

  const sectors: { label: string; value: string }[] = [];
  holdings?.forEach((holding) => {
    const sector = sectors.findIndex(
      (sector) => holding.Industry === sector.label
    );
    if (sector !== -1) {
      sectors[sector] = {
        label: sectors[sector].label,
        value: (+sectors[sector].value + holding.MKTValue).toString(),
      };
    } else {
      sectors.push({
        label: holding.Industry || 'Others',
        value: holding.MKTValue.toString(),
      });
    }
  });

  const otherSectors = sectors.slice(SHOW_AMOUNT - 1).reduce(
    (prev, curr) => {
      return {
        ...prev,
        value: +prev.value + +curr.value,
      };
    },
    { label: 'Other', value: 0 }
  );

  sectors.sort((a, b) => +b.value - +a.value);

  const todaysMovers = [...(holdings || [])];
  const todaysShakers = [...(holdings || [])];
  const overallMovers = [...(holdings || [])];
  const overallShakers = [...(holdings || [])];

  todaysMovers.sort((a, b) => b.DayPerChange - a.DayPerChange);
  todaysShakers.sort((a, b) => a.DayPerChange - b.DayPerChange);
  overallMovers.sort((a, b) => b.OverAllperchange - a.OverAllperchange);
  overallShakers.sort((a, b) => b.OverAllperchange - a.OverAllperchange);

  return (
    <Stack gap={2} pb={5} flexDirection={{ xs: 'column', md: 'row' }}>
      <Paper sx={{ flex: 1 }}>
        <Box sx={{ display: 'flex' }}>
          <StyledTab active={scan === 'stock'} onClick={() => setScan('stock')}>
            Stock Scan
          </StyledTab>
          <StyledTab
            active={scan === 'sector'}
            onClick={() => setScan('sector')}
          >
            Sector Scan
          </StyledTab>
        </Box>
        <Box>
          {isLoading ? null : scan === 'stock' ? (
            <Doughnut labels={labels} values={values} />
          ) : (
            <Doughnut
              labels={sectors
                .slice(0, SHOW_AMOUNT)
                .map((sec) => sec.label)
                .concat([otherSectors.label])}
              values={sectors
                .slice(0, SHOW_AMOUNT)
                .map((sec) => sec.value)
                .concat([otherSectors.value.toString()])}
            />
          )}
        </Box>
      </Paper>
      <Paper sx={{ flex: 1 }}>
        <Box sx={{ display: 'flex' }}>
          <StyledTab
            active={movers === 'today'}
            onClick={() => setMovers('today')}
          >
            Today&apos;s Mov &amp; Shakers
          </StyledTab>
          <StyledTab
            active={movers === 'overall'}
            onClick={() => setMovers('overall')}
          >
            Overall Mov &amp; Shakers
          </StyledTab>
        </Box>
        <Box>
          {isLoading ? null : movers === 'today' ? (
            <Stack p={2} gap={2}>
              <Typography variant='h6'>Today&apos;s Movers</Typography>
              <CustomBar
                labels={todaysMovers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.Name)}
                values={todaysMovers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.DayPerChange)}
                color='info'
              />
              <Typography variant='h6'>Today&apos;s Shakers</Typography>
              <CustomBar
                labels={todaysShakers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.Name)}
                values={todaysShakers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.DayPerChange)}
                color='error'
              />
            </Stack>
          ) : (
            <Stack p={2} gap={2}>
              <Typography variant='h6'>Overall Movers</Typography>
              <CustomBar
                labels={overallMovers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.Name)}
                values={overallMovers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.DayPerChange)}
                color='info'
              />
              <Typography variant='h6'>Overall Shakers</Typography>
              <CustomBar
                labels={overallShakers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.Name)}
                values={overallShakers
                  .slice(0, MOVER_SHAKER_AMOUNT)
                  .map((holding) => holding.DayPerChange)}
                color='error'
              />
            </Stack>
          )}
        </Box>
      </Paper>
    </Stack>
  );
};
