import { Box, BoxProps } from '@mui/material';

export const StyledLetter = ({ children }: BoxProps) => {
  return (
    <Box
      sx={{
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        p: 1,
        fontSize: 11,
        fontWeight: 400,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {children}
    </Box>
  );
};
