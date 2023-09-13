import { Typography, TypographyProps } from '@mui/material';
import React from 'react';
import { N } from 'utils/number';

type Props = { value?: string | number | undefined };

export const LTP = ({ value, ...rest }: TypographyProps & Props) => {
  const [lastPrice, setLastPrice] = React.useState<string>(
    value?.toString() || ''
  );
  const [color, setColor] =
    React.useState<TypographyProps['color']>('text.primary');

  React.useEffect(() => {
    if (!value) return;
    setLastPrice((prev) => {
      const updated = +(value || 0);
      if (+prev > updated) {
        setColor('error.main');
      } else if (+prev < updated) {
        setColor('success.main');
      } else {
        setColor('text.primary');
      }
      return updated.toString();
    });
  }, [value]);

  return (
    <Typography color={color} fontSize={13} fontWeight={500} {...rest}>
      {N(lastPrice).format()}
    </Typography>
  );
};
