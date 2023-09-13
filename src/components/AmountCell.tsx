import { TableCell, TableCellProps, Typography } from '@mui/material';

export const AmountCell = ({
  children,
  type,
  ...rest
}: TableCellProps & { type?: 'Dr' | 'Cr' }) => {
  const color =
    type === 'Dr'
      ? 'error.main'
      : type === 'Cr'
      ? 'success.main'
      : 'text.primary';

  return (
    <TableCell {...rest}>
      <Typography component='span' variant='subtitle1' color={color} noWrap>
        {children}{' '}
        <Typography component='span' variant='body2' color='text.secondary'>
          {type}
        </Typography>
      </Typography>
    </TableCell>
  );
};
