import {
  Box,
  TableCell,
  TableCellProps,
  TableRow,
  Typography,
} from '@mui/material';

export const Error = ({
  children,
  contentHeight,
  ...rest
}: TableCellProps & { contentHeight?: string | number }) => {
  return (
    <TableRow>
      <TableCell {...rest}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: contentHeight || '100%',
            my: 3,
          }}
        >
          <Typography color='text.secondary' variant='subtitle2'>
            {children ?? 'Unknown Error Occured'}
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
};
