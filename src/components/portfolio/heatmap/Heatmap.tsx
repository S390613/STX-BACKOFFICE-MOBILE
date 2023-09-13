import { Heatmap } from 'components/charts/Heatmap';
import { useLivePrices } from 'hooks/feed';
import React from 'react';
import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { WithSMC } from 'types';
import { Holding } from 'types/portfolio';
import { makeString } from 'utils/date';
import { SymbolSheet } from '../overview/SymbolSheet';

type Props = { type: WithSMC };

export const PortfolioHeatmap = ({ type }: Props) => {
  const { party } = useSelector((state) => state.auth);
  const { data } = portfolioService.usePortfolioDetailsQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: type,
    },
    { skip: !type || !party }
  );

  const holding = useLivePrices(data?.data);

  const [open, setOpen] = React.useState<boolean>(false);
  const [selectedHolding, setSelectedHolding] = React.useState<Holding>(
    {} as Holding
  );

  return (
    <>
      <Heatmap
        data={
          holding?.map((holding) => ({
            label: holding.Name,
            value: holding.Gain.toString(),
            change: holding.DayPerChange.toString(),
          })) || []
        }
        onClick={(label) => {
          const found = holding?.find((holding) => holding.Name === label);
          if (!found) return;
          setSelectedHolding(found);
          setOpen(true);
        }}
      />
      <SymbolSheet
        open={open}
        onClose={() => setOpen(false)}
        symbol={selectedHolding}
      />
    </>
  );
};
