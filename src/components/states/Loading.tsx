import { Box, BoxProps, CircularProgress } from '@mui/material';

export const Loading = ({ sx, ...rest }: BoxProps) => {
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
      <CircularProgress />
    </Box>
  );
};
