import { Box, BoxProps, Typography } from '@mui/material';

type Props = { error?: string };

export const Error = ({ sx, error, ...rest }: BoxProps & Props) => {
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
      <Typography color='text.secondary'>
        {error || 'Unknown Error Occured!'}
      </Typography>
    </Box>
  );
};
