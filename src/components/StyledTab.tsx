import { Box, styled } from '@mui/material';

export const StyledTab = styled(Box, {
  shouldForwardProp(propName) {
    return propName !== 'active';
  },
})<{ active?: boolean }>(({ theme, active }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flex: 1,
  whiteSpace: 'nowrap',
  padding: theme.spacing(1.5, 1),
  color: active ? theme.palette.text.primary : theme.palette.text.secondary,
  cursor: active ? 'default' : 'pointer',
  backgroundColor: active
    ? theme.palette.background.paper
    : theme.palette.background.light,
}));
