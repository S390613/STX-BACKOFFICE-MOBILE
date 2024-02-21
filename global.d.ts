import '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    border: string;
  }
  interface PaletteOptions {
    border: string;
  }
  interface SimplePaletteColorOptions {
    background?: string;
    gradient?: string;
    shadow?: string;
  }
  interface PaletteColor {
    background?: string;
    gradient?: string;
    shadow?: string;
  }
  interface TypeBackground {
    light: string;
    secondary: string;
  }
  export interface Components<Theme = unknown> {
    MuiTabPanel?: {
      defaultProps?: ComponentsProps['MuiTabPanel'];
      styleOverrides?: ComponentsOverrides<Theme>['MuiTabPanel'];
      variants?: ComponentsVariants['MuiTabPanel'];
    };
  }
}

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_PORTFOLIO_SERVICE_URL: string;
      NEXT_PUBLIC_MOBILE_SERVICE_URL: string;
      NEXT_PUBLIC_ORGANIZATION_NAME: string;
      NEXT_PUBLIC_SOLR_SERVICE_URL: string;
      NEXT_PUBLIC_FEED_SERVICE_URL: string;
      NEXT_PUBLIC_USE_PROXY_SERVICE: '1' | '0';
      NEXT_PUBLIC_BYPASS_LOGIN: '1' | '0';
    }
  }
}
