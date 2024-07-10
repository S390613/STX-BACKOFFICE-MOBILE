
import {
  Box,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { PLReportRequest } from 'types/portfolio';
import { N } from 'utils/number';
import { InfoButton } from './InfoButton';
import { PLCard } from './PLCard';

type Props = { selectedView: string, filters: PLReportRequest }

export const EquityReport = ({ selectedView, filters }: Props) => {

  const { party } = useSelector((state) => state.auth);

  const { data, isLoading, isError } = portfolioService.usePlReportQuery(
    filters,
    { skip: !party }
  );
  console.log(data)

  const total =
    data?.data?.reduce((total, curr) => (total += curr.TotalGainLoss), 0) || 0;

  return (<>
    {isLoading ? (
      <Skeleton sx={{ height: 90 }} />
    ) : (
      <Paper sx={{ px: 1.5, py: 2.5 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'start',
            gap: 2,
          }}
        >
          <Stack gap={0.5}>
            <Typography variant='subtitle1'>Overall Gain | Loss</Typography>
            <Typography
              variant='h2'
              sx={{
                color:
                  total > 0
                    ? 'success.main'
                    : total < 0
                      ? 'error.main'
                      : 'text.primary',
              }}
            >
              {N(total).format()}
            </Typography>
          </Stack>
          <InfoButton />
        </Box>
      </Paper>
    )}

    {isLoading ? (
      <Loading />
    ) : isError ? (
      <Error />
    ) : data?.data?.length === 0 ? (
      <NoData />
    ) : (
      <Stack direction='row' flexWrap='wrap' gap={2}>
        {data?.data?.map((report) => (
          <PLCard
            key={[report.Secu, report.OpDate, report.BuyAVGRate].join(',')}
            report={report}
            fullWidth={selectedView === 'list'}
          />
        ))}
      </Stack>
    )}
  </>)
}
