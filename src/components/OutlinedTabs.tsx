import { TabList } from '@mui/lab';
import { styled } from '@mui/material';

export const OutlinedTabs = styled(TabList)(({ theme }) => ({
  border: '1px solid',
  borderColor: theme.palette.primary.main,
  borderRadius: '12px',
  minHeight: 24,
  '& .MuiTabs-flexContainer': {
    justifyContent: 'space-between',
  },
  '& .MuiTab-root': {
    textTransform: 'inherit',
    minHeight: 24,
    paddingBlock: theme.spacing(1),
  },
  '& .MuiTab-root.Mui-selected': {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
  },
  '& .MuiTabs-indicator': {
    display: 'none',
  },
}));
