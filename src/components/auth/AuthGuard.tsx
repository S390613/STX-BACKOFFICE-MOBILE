import { useRouter } from 'next/router';
import React from 'react';
import { useSelector } from 'store';

type Props = { children?: React.ReactNode };

export const AuthGuard = ({ children }: Props) => {
  const router = useRouter();
  const { party } = useSelector((state) => state.auth);
  const [checked, setChecked] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (!party) {
      router.replace({
        pathname: '/',
        query: {
          redirect: encodeURIComponent(router.asPath),
        },
      });
    } else {
      setChecked(true);
    }
  }, [party]);

  if (!checked) return null;
  return <>{children}</>;
};
