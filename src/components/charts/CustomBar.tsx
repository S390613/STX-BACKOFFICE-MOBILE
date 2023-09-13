import { Box, Stack, Typography, useTheme } from '@mui/material';

type Props = { labels: any[]; values: any[]; color: 'info' | 'error' };

export const CustomBar = ({ labels, values, color }: Props) => {
  const theme = useTheme();
  return (
    <Stack gap={1}>
      {labels.map((label, i) => (
        <Box key={label} sx={{ display: 'flex', gap: 0.5 }}>
          <Box
            sx={{
              bgcolor: `${theme.palette[color].dark}16`,
              flex: { xs: 0.8, sm: 0.9 },
              borderRadius: '4px',
            }}
          >
            <Box
              sx={{
                width: `${(20 / (i + 1) + 60).toFixed(0)}%`,
                bgcolor: theme.palette[color].dark,
                borderRadius: '4px',
                px: 1,
              }}
            >
              <Typography variant='body2' noWrap>
                {label}
              </Typography>
            </Box>
          </Box>
          <Typography flex={{ xs: 0.2, sm: 0.1 }} variant='body2' align='right'>
            ({values[i].toFixed(2)}%)
          </Typography>
        </Box>
      ))}
    </Stack>
  );
};
