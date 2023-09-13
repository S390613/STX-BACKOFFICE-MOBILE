import { ThemeProvider } from '@mui/material/styles';
import React from 'react';
import { useSelector } from 'store';
import { makeTheme } from 'theme';

type Props = { children?: React.ReactNode };

export const ThemeContext = ({ children }: Props) => {
  const { theme } = useSelector((state) => state.app);
  return <ThemeProvider theme={makeTheme(theme)}>{children}</ThemeProvider>;
};
