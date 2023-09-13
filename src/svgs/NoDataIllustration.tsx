import { useTheme } from '@mui/material';

export const NoDataIllustration = () => {
  const theme = useTheme();
  return theme.palette.mode === 'dark' ? (
    <svg
      width='100'
      height='100'
      viewBox='0 0 100 100'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <circle cx='50' cy='50' r='50' fill='#2E2E2E' />
      <rect
        x='0.134766'
        y='40.3154'
        width='52.5974'
        height='61.039'
        rx='4'
        transform='rotate(-14.9259 0.134766 40.3154)'
        fill='#2D385A'
      />
      <path
        d='M27.4082 70.6104C27.4082 67.2966 30.0945 64.6104 33.4082 64.6104H56.2892C58.9845 64.6104 61.349 66.4076 62.0704 69.0045L65.7199 82.1428L33.2049 81.0406C29.9722 80.931 27.4082 78.2786 27.4082 75.0441V70.6104Z'
        fill='#3B5BCC'
      />
      <rect
        x='27.0146'
        y='18.8311'
        width='52.5974'
        height='61.039'
        rx='4'
        fill='#525965'
      />
      <rect
        x='33.9004'
        y='32.4688'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#272727'
      />
      <rect
        x='33.9004'
        y='40.2598'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#272727'
      />
      <rect
        x='33.9004'
        y='48.0527'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#272727'
      />
      <rect
        x='33.9004'
        y='55.8438'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#272727'
      />
      <rect
        x='33.9004'
        y='63.6367'
        width='22.0779'
        height='2.5974'
        rx='1.2987'
        fill='#272727'
      />
    </svg>
  ) : (
    <svg
      width='100'
      height='100'
      viewBox='0 0 100 100'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <circle cx='50' cy='50' r='50' fill='#647DC8' fillOpacity='0.1' />
      <rect
        x='0.134766'
        y='40.3152'
        width='52.5974'
        height='61.039'
        rx='4'
        transform='rotate(-14.9259 0.134766 40.3152)'
        fill='#C9D0E7'
      />
      <path
        d='M27.4082 70.6106C27.4082 67.2969 30.0945 64.6106 33.4082 64.6106H56.2892C58.9845 64.6106 61.349 66.4078 62.0704 69.0047L65.7199 82.1431L33.2049 81.0409C29.9722 80.9313 27.4082 78.2789 27.4082 75.0443V70.6106Z'
        fill='#314DA1'
      />
      <rect
        x='27.0146'
        y='18.8311'
        width='52.5974'
        height='61.039'
        rx='4'
        fill='white'
      />
      <rect
        x='33.9014'
        y='32.4678'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#EFF2F9'
      />
      <rect
        x='33.9014'
        y='40.26'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#EFF2F9'
      />
      <rect
        x='33.9014'
        y='48.052'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#EFF2F9'
      />
      <rect
        x='33.9014'
        y='55.8442'
        width='38.961'
        height='2.5974'
        rx='1.2987'
        fill='#EFF2F9'
      />
      <rect
        x='33.9014'
        y='63.6362'
        width='22.0779'
        height='2.5974'
        rx='1.2987'
        fill='#EFF2F9'
      />
    </svg>
  );
};
