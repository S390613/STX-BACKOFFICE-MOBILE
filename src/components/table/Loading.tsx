import type { TableCellProps } from '@mui/material';
import { Box, CircularProgress, TableCell, TableRow } from '@mui/material';

export const Loading = ({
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
          <CircularProgress />
        </Box>
      </TableCell>
    </TableRow>
  );
};
