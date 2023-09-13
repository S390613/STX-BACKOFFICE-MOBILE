import {
  Box,
  Stack,
  Typography,
  darken,
  lighten,
  styled,
  useTheme,
} from '@mui/material';

const LegendBox = styled(Box)(({ theme }) => ({
  height: '20px',
  width: '60px',
  display: 'flex',
  justifyContent: 'center',
  alignContent: 'center',
  fontWeight: 400,
}));

type Props = {
  data: { label: string; value: string; change: string }[];
  onClick?: (label: string) => void;
};

export const Heatmap = ({ data, onClick }: Props) => {
  const theme = useTheme();

  const adjust = theme.palette.mode === 'dark' ? darken : lighten;

  const getColor = (change: string) => {
    if (+change <= -5) return adjust(theme.palette.error.light, 0.1);
    if (+change > -5 && +change <= -3)
      return adjust(theme.palette.error.light, 0.4);
    if (+change > -3 && +change < 0)
      return adjust(theme.palette.error.light, 0.7);
    if (+change === 0) return theme.palette.background.paper;
    if (+change > 0 && +change < 3)
      return adjust(theme.palette.success.light, 0.7);
    if (+change >= 3 && +change < 5)
      return adjust(theme.palette.success.light, 0.4);
    if (+change >= 5)
      return adjust(
        theme.palette.success.light,
        theme.palette.mode === 'dark' ? 0.3 : 0
      );
  };

  return (
    <Stack gap={2}>
      <Stack alignItems='center' gap={1}>
        <Box sx={{ display: 'flex' }}>
          <LegendBox bgcolor={getColor('5')}>&gt; 5%</LegendBox>
          <LegendBox bgcolor={getColor('3')}>3 to 5%</LegendBox>
          <LegendBox bgcolor={getColor('1')}>0 to 3%</LegendBox>
          <LegendBox bgcolor={getColor('0')}>0%</LegendBox>
          <LegendBox bgcolor={getColor('-1')}>0 to -3%</LegendBox>
          <LegendBox bgcolor={getColor('-3')}>-3 to -5%</LegendBox>
          <LegendBox bgcolor={getColor('-5')}>&lt; -5%</LegendBox>
        </Box>
      </Stack>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.25 }}>
        {data.map((obj) => (
          <Stack
            onClick={() => onClick?.(obj.label)}
            key={obj.label}
            sx={{
              width: {
                xs: 'calc(33% - 2px)',
                sm: 'calc(25% - 2px)',
                md: 'calc(20% - 2px)',
                lg: 'calc(16.66% - 2px)',
              },
              px: 0.5,
              py: 1,
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: getColor(obj.change),
              border: '1px solid',
              borderColor:
                +obj.change === 0
                  ? theme.palette.mode === 'dark'
                    ? 'transparent'
                    : 'divider'
                  : 'transparent',
            }}
          >
            <Typography noWrap sx={{ width: '100%' }} align='center'>
              {obj.label}
            </Typography>
            <Typography variant='subtitle2'>{obj.value}</Typography>
            <Typography variant='body2'>({obj.change}%)</Typography>
          </Stack>
        ))}
      </Box>
    </Stack>
  );
};
