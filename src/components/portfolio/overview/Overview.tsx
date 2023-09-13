import { Stack } from '@mui/material';
import { Error } from 'components/states/Error';
import { Loading } from 'components/states/Loading';
import { NoData } from 'components/states/NoData';
import { useLivePrices } from 'hooks/feed';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { WithSMC } from 'types';
import { makeString } from 'utils/date';
import { SymbolCard } from './SymbolCard';

type Props = { type: WithSMC };

export const Overview = ({ type }: Props) => {
  const { party } = useSelector((state) => state.auth);
  const { data, isLoading, isError } =
    portfolioService.usePortfolioDetailsQuery(
      {
        FromDate: makeString(new Date(2020, 3, 1)),
        ToDate: makeString(new Date()),
        Party: party,
        WithSMC: type,
      },
      { skip: !type || !party }
    );

  const holdings = useLivePrices(data?.data);

  return (
    <Stack gap={2} pb={8} direction='row' flexWrap='wrap'>
      {isLoading ? (
        <Loading />
      ) : isError ? (
        <Error />
      ) : data?.data?.length === 0 ? (
        <NoData />
      ) : (
        holdings?.map((symbol) => (
          <SymbolCard key={symbol.ISIN} symbol={symbol} />
        ))
      )}
    </Stack>
  );
};
