import { Stack, StackProps, Typography, TypographyProps } from '@mui/material';
import { N } from 'utils/number';
import { LTP } from './LTP';

type Props = {
  label: string;
  value?: string | number;
  color?: TypographyProps['color'];
  bracketValue?: string | number;
  isCurrency?: boolean;
  isNaN?: boolean;
  isLTP?: boolean;
  align?: TypographyProps['textAlign'];
};

export const TextElement = ({
  label,
  value,
  color,
  bracketValue,
  isCurrency,
  isNaN,
  isLTP,
  align,
  ...rest
}: StackProps & Props) => {
  return (
    <Stack justifyContent='space-between' gap={0.25} {...rest}>
      <Typography
        textAlign={align}
        color='text.secondary'
        fontSize={13}
        fontWeight={400}
      >
        {label}
      </Typography>
      {isLTP ? (
        <LTP value={value} />
      ) : (
        <Typography
          textAlign={align}
          fontSize={13}
          fontWeight={500}
          color={color}
          noWrap
        >
          {value !== 'undefined'
            ? isNaN
              ? value === ''
                ? '--'
                : value ?? '--'
              : N(value).format(!isCurrency)
            : '--'}{' '}
          {bracketValue && (
            <Typography
              component='span'
              fontSize={11}
              fontWeight={400}
              color={color}
            >
              {bracketValue}
            </Typography>
          )}
        </Typography>
      )}
    </Stack>
  );
};
