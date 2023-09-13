import { portfolioService } from 'services/portfolio';
import { useSelector } from 'store';
import { WithSMC } from 'types';
import { makeString } from 'utils/date';

export const usePrefetchPortfolio = () => {
  const { party } = useSelector((state) => state.auth);
  portfolioService.usePortfolioSummaryQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: WithSMC.ALL,
    },
    { skip: !party }
  );
  portfolioService.usePortfolioSummaryQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: WithSMC.SMC,
    },
    { skip: !party }
  );
  portfolioService.usePortfolioSummaryQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: WithSMC.NON_SMC,
    },
    { skip: !party }
  );
  portfolioService.usePortfolioDetailsQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: WithSMC.ALL,
    },
    { skip: !party }
  );
  portfolioService.usePortfolioDetailsQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: WithSMC.SMC,
    },
    { skip: !party }
  );
  portfolioService.usePortfolioDetailsQuery(
    {
      FromDate: makeString(new Date(2020, 3, 1)),
      ToDate: makeString(new Date()),
      Party: party,
      WithSMC: WithSMC.NON_SMC,
    },
    { skip: !party }
  );
};
