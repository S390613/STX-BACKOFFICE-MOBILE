import type { TableCellProps } from '@mui/material';
import { Box, TableCell, TableRow, Typography } from '@mui/material';
import { NoDataIllustration } from 'svgs/NoDataIllustration';

export const NoData = ({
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
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: contentHeight || '100%',
            my: 3,
          }}
        >
          <NoDataIllustration />
          <Typography color='text.secondary' variant='subtitle2'>
            {children ?? 'No record found!'}
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
};
