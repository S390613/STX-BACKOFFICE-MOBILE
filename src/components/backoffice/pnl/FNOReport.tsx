
import {
  Box,
  Paper,
  Skeleton,
  Stack,
  Typography,
  Divider,
  IconButton
} from '@mui/material';
import { Info } from '@mui/icons-material';

import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import React from 'react';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { PLReportRequest } from 'types/portfolio';
import { N } from 'utils/number';
import { FNOCard } from './FNOCard';
import { FNOSheet } from './FNOSheet';
import styles from './pl.module.css'
type Props = { selectedView: string, filters: PLReportRequest, setShowDownloadOption: Function }

export const FNOReport = ({ selectedView, filters, setShowDownloadOption }: Props) => {
  const { party } = useSelector((state) => state.auth);

  let result = portfolioService.useGetFNOPnLReportQuery(
    {
      "partyCode": filters.Party,
      "fromDate": filters.FromDate,
      "toDate": filters.ToDate
    },
    { skip: !party }
  );

  const { data, isLoading, isError } = result
  const [open, setOpen] = React.useState<boolean>(false);

  setShowDownloadOption(data?.scripts?.length ? true : false)

  return (<>
    {isLoading ? (
      <Skeleton sx={{ height: 90 }} />
    ) : (
      <Paper sx={{ px: 1.5, py: 2.5 }}>
        <Box >
          <Stack className={styles.summaryStack}>
            < Stack className={styles.summaryStack2}>
              <Typography variant='subtitle1'>Total Realized P&L
              </Typography>
              <Typography
                variant='h2'
                sx={{
                  color:
                    data?.totalRealisedPnL && data?.totalRealisedPnL > 0
                      ? 'success.main'
                      : data?.totalRealisedPnL && data?.totalRealisedPnL < 0
                        ? 'error.main'
                        : 'text.primary',
                }}
              >
                {N(data?.totalRealisedPnL || 0).format()}
              </Typography>
            </Stack >
            <Divider orientation='vertical' flexItem />
            <Stack className={styles.summaryStack2} >
              <Typography variant='subtitle1'>Total Unrealized P&L</Typography>
              <Typography
                variant='h2'
                sx={{
                  color:
                    data?.totalUnrealisedPnL && data?.totalUnrealisedPnL > 0
                      ? 'success.main'
                      : data?.totalUnrealisedPnL && data?.totalUnrealisedPnL < 0
                        ? 'error.main'
                        : 'text.primary',
                }}
              >
                {N(data?.totalUnrealisedPnL || 0).format()}
              </Typography>
            </Stack>
            <Divider orientation='vertical' flexItem />
            <Stack className={styles.summaryStack2} direction={'row'}>
              <Stack direction={'row'} gap={1} alignItems={'center'}>
                <Typography variant='subtitle1'>Charges & Taxes</Typography>
                <IconButton
                  sx={{ color: 'primary.main', alignItems: 'self-start' }}
                  onClick={() => setOpen(true)}
                >
                  <Info fontSize='small' />
                </IconButton>
              </Stack>
              <Typography
                variant='h2'
              >
                {N(data?.totalChargesAndTaxes || 0).format()}
              </Typography>

            </Stack>
          </Stack>
        </Box >
      </Paper >
    )}
    {
      isLoading ? (
        <Loading />
      ) : isError ? (
        <Error />
      ) : data?.scripts?.length === 0 ? (
        <NoData />
      ) : (
        <>
          <Stack direction='row' flexWrap='wrap' gap={2}>
            {data?.scripts?.map((report, i) => (
              <FNOCard
                key={i}
                report={report}
                fullWidth={selectedView === 'list'}
              />
            ))}
          </Stack>
          {
            data && <FNOSheet report={data} open={open} onClose={() => setOpen(false)} />
          }

        </>
      )
    }
  </>)
}
