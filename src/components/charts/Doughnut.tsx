import { Box, Stack, Typography, useTheme } from '@mui/material';
import { ArcElement, Chart } from 'chart.js';
import { Doughnut as DoughnutChart } from 'react-chartjs-2';

type Props = { labels: any[]; values: any[] };

Chart.register(ArcElement);

export const Doughnut = ({ labels, values }: Props) => {
  const theme = useTheme();
  const colors = ['#3E7DF8', '#63C5C8', '#FFCF55', '#10C679', '#FF9999'];
  colors.splice(labels.length - 1);
  colors.push(
    theme.palette.mode === 'dark' ? 'rgba(221, 228, 233, 0.25)' : '#DDE4E9'
  );

  const totalValue = values.reduce((prev, curr) => +prev + +curr, 0);

  const getPercentage = (val: number) => {
    return `${((val / totalValue) * 100).toFixed(2)}%`;
  };

  return (
    <Stack sx={{ p: 2, alignItems: 'center' }}>
      <Box
        sx={{
          flex: 1,
          pb: 2,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <DoughnutChart
          width={200}
          height={200}
          data={{
            labels,
            datasets: [
              {
                label: 'Market Value',
                data: values,
                backgroundColor: colors,
              },
            ],
          }}
          options={{
            cutout: 45,
            borderColor: 'transparent',
            elements: {
              arc: {
                borderWidth: 2,
                borderColor: theme.palette.background.paper,
              },
            },
          }}
        />
      </Box>
      <Box
        sx={{
          display: 'flex',
          flex: 0.5,
          alignItems: 'start',
          flexWrap: 'wrap',
          columnGap: 1,
          rowGap: 2,
        }}
      >
        {labels.map((label, i) => (
          <Box
            key={label}
            sx={{
              flexBasis: { xs: 130, md: 160 },
              display: 'flex',
              gap: 0.5,
            }}
          >
            <Box>
              <Box
                sx={{
                  m: 0.5,
                  height: 10,
                  width: 10,
                  borderRadius: '100%',
                  bgcolor: colors[i],
                }}
              />
            </Box>
            <Box>
              <Typography color='text.secondary' variant='body2'>
                {label}
              </Typography>
              <Typography variant='subtitle1'>
                {getPercentage(values[i])}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Stack>
  );
};
