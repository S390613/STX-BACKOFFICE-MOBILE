import { TableRow, styled } from '@mui/material';

export const StyledRow = styled(TableRow)(({ theme }) => ({
  backgroundColor: theme.palette.background.secondary,
  boxShadow: theme.shadows[1],
  height: 76,
  '& .MuiTableCell-root': {
    padding: theme.spacing(1.5),
    borderTop: '1px solid',
    borderBottom: '1px solid',
    borderColor:
      theme.palette.mode === 'dark' ? 'transparent' : theme.palette.border,
    borderRadius: '4px',
  },
  '& .MuiTableCell-root:first-of-type': {
    borderLeft: '1px solid',
    borderColor:
      theme.palette.mode === 'dark' ? 'transparent' : theme.palette.border,
    borderRight: 'none',
  },
  '& .MuiTableCell-root:last-of-type': {
    borderLeft: 'none',
    borderRight: '1px solid',
    borderColor:
      theme.palette.mode === 'dark' ? 'transparent' : theme.palette.border,
  },
}));
