import { ThemeOptions, createTheme } from '@mui/material/styles';

const light: ThemeOptions = {
  palette: {
    mode: 'light',
    background: {
      default: '#ffffff',
      paper: '#ffffff',
      light: '#F6F7FBCC',
      secondary: '#ffffff',
    },
    primary: {
      main: '#3F4599',
      dark: '#3F4599',
      background: '#547FFF1A',
      shadow: '0px 4px 4px rgba(211, 214, 221, 0.5)',
    },
    error: {
      background: '#FF5A5A12',
      main: '#F52424',
      light: '#F0655D',
      gradient: 'linear-gradient(90.26deg, #FFDFDF -20.57%, #FFFFFF 108.56%)',
      shadow: '0px 8px 15px rgba(255, 53, 53, 0.26)',
      dark: '#FF9999',
    },
    success: {
      background: '#0FAD5812',
      main: '#0AA853',
      light: '#10C679',
      gradient: 'linear-gradient(90.26deg, #E0FFEE -20.57%, #FFFFFF 108.56%)',
      shadow: '0px 8px 15px rgba(15, 173, 171, 0.24)',
    },
    warning: {
      main: '#FBBB18',
    },
    info: {
      dark: '#A6C8FC',
      main: '#0288d1',
    },
    text: {
      primary: '#191A1E',
      secondary: '#5A606B',
    },
    divider: '#E5E8ED',
    border: '#F1F2F4',
  },
  shadows: [
    'none',
    '0px 8px 15px 0px #D8DBDF80',
    '0px 8px 15px rgba(228, 232, 236, 0.68)',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
  ],
};

const dark: ThemeOptions = {
  palette: {
    mode: 'dark',
    background: {
      default: '#191927',
      paper: '#161623',
      secondary: '#14141F',
      light: '#11111B',
    },
    primary: {
      main: '#3F4599',
      dark: '#7E85EA',
      background: '#547FFF1A',
      shadow: '0px 4px 4px rgba(211, 214, 221, 0.5)',
    },
    error: {
      background: '#FF5A5A12',
      main: '#F0655D',
      light: '#F0655D',
      gradient: 'linear-gradient(90.29deg, #370D0D -20.53%, #2C2C2C 99.49%)',
      shadow: 'none',
      dark: '#FF5556',
    },
    success: {
      background: '#0FAD5812',
      main: '#0AA853',
      light: '#10C679',
      gradient: 'linear-gradient(90.29deg, #083D26 -20.53%, #2C2C2C 99.49%)',
      shadow: 'none',
    },
    warning: {
      main: '#FBBB18',
    },
    info: {
      dark: '#4F95FF',
      main: '#0288d1',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#A4A4A4',
    },
    action: {
      active: '#A4A4A4', // svg icon stroke color
      disabled: '#A4A4A4', // disabled button text color
      disabledOpacity: 1, // disabled button background opacity
      selectedOpacity: 0, // menu item selected background opacity
    },
    divider: '#404040',
    border: '#383838',
  },
  shadows: [
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
    'none',
  ],
};

const components: ThemeOptions['components'] = {
  MuiBreadcrumbs: {
    defaultProps: {
      separator: '>',
    },
  },
  MuiButton: {
    styleOverrides: {
      contained: ({ ownerState, theme }) => ({
        '&:hover': {
          backgroundColor:
            theme.palette[
              ownerState.color === 'inherit'
                ? 'primary'
                : ownerState.color || 'primary'
            ].main,
          opacity: 0.9,
        },
      }),
      text: ({ ownerState, theme }) => ({
        ...((ownerState.color === undefined ||
          ownerState.color === 'primary') && {
          color: theme.palette.primary.dark,
        }),
        textDecoration: 'underline',
        '&:hover': {
          textDecoration: 'underline',
        },
      }),
    },
    defaultProps: {
      disableElevation: true,
      disableRipple: true,
      disableTouchRipple: true,
      disableFocusRipple: true,
    },
  },
  MuiCssBaseline: {
    styleOverrides: (theme) => ({
      '.MuiPopper-root.MuiPickersPopper-root': {
        zIndex: theme.zIndex.tooltip,
      },
      '.MuiModal-root.MuiPopover-root.MuiMenu-root': {
        zIndex: theme.zIndex.tooltip,
        '& .MuiPaper-root': {
          boxShadow: theme.shadows[1],
          '& .MuiList-root': {
            paddingLeft: 0,
          },
        },
      },
    }),
  },
  MuiChip: {
    styleOverrides: {
      filled: ({ theme }) => ({
        ...(theme.palette.mode === 'dark' && {
          backgroundColor: theme.palette.divider,
        }),
      }),
      root: ({ theme }) => ({
        height: 20,
        paddingInline: theme.spacing(1),
        width: 'auto',
        borderRadius: '3px',
      }),
      label: ({ ownerState, theme }) => ({
        fontSize: 11,
        fontWeight: 400,
        padding: 0,
        ...(ownerState.color === undefined && {
          color:
            theme.palette.mode === 'dark'
              ? theme.palette.text.primary
              : theme.palette.text.secondary,
        }),
      }),
    },
    variants: [
      {
        props: { size: 'small' },
        style: {
          height: 16,
        },
      },
    ],
  },
  MuiCircularProgress: {
    defaultProps: {
      size: 28,
    },
  },
  MuiDialog: {
    defaultProps: {
      maxWidth: 'xs',
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: ({ ownerState }) => ({
        ...(ownerState.anchor === 'bottom'
          ? {
              borderTopRightRadius: '8px',
              borderTopLeftRadius: '8px',
              maxWidth: '800px',
              marginInline: 'auto',
            }
          : {
              borderRadius: 0,
            }),
        ...(ownerState.anchor === 'right'
          ? {
              maxWidth: '500px',
            }
          : {}),
      }),
    },
  },
  MuiFilledInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        height: 40,
        paddingBlock: 0,
        border: 'none',
        borderRadius: '4px',
        backgroundColor:
          theme.palette.mode === 'dark'
            ? theme.palette.background.secondary
            : theme.palette.background.light,
        '&:before': {
          borderBottom: 'none',
        },
        '&:after': {
          borderBottom: 'none',
        },
        '&.Mui-focused': {
          borderColor: theme.palette.divider,
        },
        transition: 'background-color 0s',
        '&:hover': {
          backgroundColor:
            theme.palette.mode === 'dark'
              ? theme.palette.background.secondary
              : theme.palette.background.light,
          '&:not(.Mui-disabled):before': {
            borderBottom: 'none',
          },
          '&:not(.Mui-disabled):after': {
            borderBottom: 'none',
          },
        },
        '& .MuiInputAdornment-root.MuiInputAdornment-positionStart.MuiInputAdornment-root:not(.MuiInputAdornment-hiddenLabel)':
          { marginTop: 0 },
      }),
      input: {
        paddingBlock: 0,
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        padding: 0,
      },
    },
    defaultProps: {
      disableFocusRipple: true,
      disableRipple: true,
      disableTouchRipple: true,
    },
  },
  MuiInputBase: {
    styleOverrides: {
      input: {
        '&::placeholder': {
          fontSize: 13,
        },
      },
    },
  },
  MuiList: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: theme.spacing(0, 0, 0, 2),
        listStyle: 'circle',
      }),
    },
  },
  MuiListItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        display: 'list-item',
        padding: 0,
        fontSize: 13,
        margin: theme.spacing(1, 0),
      }),
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&:hover': {
          backgroundColor: theme.palette.background.light,
        },
        '&.Mui-selected': {
          color: theme.palette.primary.main,
          '&:hover': {
            backgroundColor: theme.palette.background.light,
          },
          '&::after': {
            position: 'absolute',
            right: '8px',
            content: "' ✔'",
          },
        },
      }),
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        paddingRight: theme.spacing(2.25),
        [theme.breakpoints.down('md')]: {
          paddingRight: theme.spacing(1.25),
        },
      }),
      notchedOutline: ({ theme }) => ({
        borderColor: theme.palette.divider,
      }),
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: ({ theme }) => ({
        border: '1px solid',
        backgroundImage: 'none',
        borderRadius: '8px',
        transition: 'box-shadow 0s',
        borderColor:
          theme.palette.mode === 'dark'
            ? theme.palette.background.paper
            : theme.palette.border,
      }),
    },
  },
  MuiRadio: {
    styleOverrides: {
      root: {
        paddingBlock: 0,
      },
    },
  },
  MuiSelect: {
    styleOverrides: {
      outlined: ({ theme }) => ({
        padding: theme.spacing(1),
      }),
    },
  },
  MuiSkeleton: {
    defaultProps: {
      variant: 'rounded',
    },
  },
  MuiTabPanel: {
    styleOverrides: {
      root: {
        padding: 0,
      },
    },
  },
  MuiTabs: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: 0,
        borderBottom: '1px solid',
        borderColor: theme.palette.divider,
      }),
    },
    defaultProps: {
      variant: 'scrollable',
      TabIndicatorProps: { hidden: true },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: ({ theme }) => ({
        fontWeight: 400,
        minWidth: 'unset',
        borderBottom: '3px solid',
        borderColor: 'transparent',
        paddingInline: 0,
        marginInline: theme.spacing(1),
        '&.Mui-selected': {
          color: theme.palette.text.primary,
          borderBottom: '3px solid',
          borderColor: theme.palette.primary.main,
        },
        '&:first-of-type': {
          marginLeft: 0,
        },
        '&:last-of-type': {
          marginRight: 0,
        },
      }),
    },
  },
  MuiTableHead: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor:
          theme.palette.mode === 'dark'
            ? theme.palette.background.paper
            : theme.palette.background.light,
        '& .MuiTableCell-root': {
          color: theme.palette.text.secondary,
          fontWeight: 400,
          '&:first-of-type': {
            borderBottomLeftRadius: '4px',
            borderTopLeftRadius: '4px',
          },
          '&:last-of-type': {
            borderTopRightRadius: '4px',
            borderBottomRightRadius: '4px',
          },
        },
      }),
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: {
        borderBottom: 'none',
        padding: 8,
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      size: 'small',
    },
  },
};

const typography: ThemeOptions['typography'] = {
  h1: {
    fontSize: 24,
    fontWeight: 700,
  },
  h2: {
    fontSize: 20,
    fontWeight: 500,
  },
  h5: {
    fontSize: 18,
    fontWeight: 500,
  },
  h6: {
    fontSize: 16,
    fontWeight: 500,
  },
  body1: {
    fontSize: 14,
    fontWeight: 400,
  },
  body2: {
    fontSize: 12,
    fontWeight: 400,
  },
  subtitle1: {
    fontSize: 14,
    fontWeight: 500,
  },
  subtitle2: {
    fontSize: 12,
    fontWeight: 500,
  },
  button: {
    textTransform: 'inherit',
  },
};

const zIndex: ThemeOptions['zIndex'] = {
  mobileStepper: 1000,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1300,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500,
};

export const makeTheme = (mode: 'light' | 'dark') =>
  createTheme(
    { components, typography, zIndex },
    mode === 'light' ? light : dark
  );
