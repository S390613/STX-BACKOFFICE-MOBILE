import { ImportExport } from '@mui/icons-material';
import { Box, TableCell, TableCellProps, Typography } from '@mui/material';

export interface SortableProps {
  title: string;
  subtitle: string;
}

export const SortableCell = ({
  title,
  subtitle,
  ...rest
}: TableCellProps & SortableProps) => {
  return (
    <TableCell {...rest}>
      <Box sx={{ display: 'flex', alignItems: 'end' }}>
        <Box>
          <Typography variant='caption' component='p' noWrap>
            {title}
          </Typography>
          <Typography variant='caption' component='p' noWrap>
            {subtitle}
          </Typography>
        </Box>
        <ImportExport />
      </Box>
    </TableCell>
  );
};
