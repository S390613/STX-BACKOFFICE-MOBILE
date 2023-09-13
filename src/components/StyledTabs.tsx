import { TabList } from '@mui/lab';
import { styled } from '@mui/material';

export const StyledTabs = styled(TabList)(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === 'dark'
      ? theme.palette.background.paper
      : theme.palette.background.light,
  borderRadius: '4px',
  minHeight: 'unset',
  height: 40,
  borderBottom: 0,
  padding: theme.spacing(0, 0.5),
  '& .MuiTabs-flexContainer': {
    height: 40,
    alignItems: 'center',
  },
  '& .MuiTab-root': {
    minHeight: 'unset',
    padding: theme.spacing(0, 1.5),
    height: 30,
    margin: 0,
    border: 'none',
  },
  '& .MuiTab-root.Mui-selected': {
    border: 'none',
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    borderRadius: '4px',
    boxShadow: 1,
    fontSize: 13,
    fontWeight: 400,
  },
  '& .MuiTabs-indicator': {
    display: 'none',
  },
}));
