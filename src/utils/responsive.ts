import { CardProps, DialogProps, DrawerProps } from '@mui/material';

export const getDrawerProps = (): DrawerProps => {
  return {
    slotProps: { backdrop: { sx: { display: { xs: 'block', md: 'none' } } } },
    sx: { display: { xs: 'block', md: 'none' } },
  };
};

export const getDialogProps = (): Omit<DialogProps, 'open'> => {
  return {
    slotProps: { backdrop: { sx: { display: { xs: 'none', md: 'block' } } } },
    sx: { display: { xs: 'none', md: 'block' } },
  };
};

export const getCardProps = (sx?: CardProps['sx']): CardProps => {
  return {
    sx: {
      p: 1.5,
      cursor: 'pointer',
      width: { xs: '100%', sm: 'calc(50% - 8px)', md: 'calc(33% - 8px)' },
      ...sx,
    },
  };
};
