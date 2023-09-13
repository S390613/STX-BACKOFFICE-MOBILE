import { Box, BoxProps, Stack, Typography } from '@mui/material';
import { NoDataIllustration } from 'svgs/NoDataIllustration';

export const NoData = ({ sx, ...rest }: BoxProps) => {
  return (
    <Box
      sx={{
        display: 'grid',
        placeItems: 'center',
        minHeight: '250px',
        width: '100%',
        ...sx,
      }}
      {...rest}
    >
      <Stack gap={1} alignItems='center'>
        <NoDataIllustration />
        <Typography color='text.secondary'>No record found!</Typography>
      </Stack>
    </Box>
  );
};
