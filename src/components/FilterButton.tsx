import { FilterList } from '@mui/icons-material';
import { Box, BoxProps, styled } from '@mui/material';

export const FilterBox = styled(Box)(({ theme }) => ({
  border: '1px solid',
  borderColor: theme.palette.divider,
  color: theme.palette.text.secondary,
  padding: theme.spacing(0.5),
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '4px',
  cursor: 'pointer',
  '&:hover': {
    borderColor: theme.palette.primary.main,
    color: theme.palette.primary.main,
  },
}));

type Props = { withText?: boolean };

export const FilterButton = ({
  withText,
  ...rest
}: Pick<BoxProps, 'onClick' | 'sx'> & Props) => {
  return (
    <FilterBox {...rest}>
      <FilterList /> {withText && 'Filter'}
    </FilterBox>
  );
};
