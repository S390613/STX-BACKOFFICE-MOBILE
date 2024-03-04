import { Box, CircularProgress } from '@mui/material';
import axios from 'axios';
import cookie from 'cookie';
import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import React from 'react';
import { store, useDispatch } from 'store';
import { authSlice } from 'store/auth.slice';
import { LoginRequest } from 'types/auth';
import { handleError } from 'utils/error';

interface HomeProps {
  session: string;
}

export default function Home({ session }: HomeProps) {
  const router = useRouter();
  const dispatch = useDispatch();

  const login = async (request: LoginRequest) => {
    try {
      if (!request.UserId) {
        router.replace('/404');
        return;
      }
      dispatch(authSlice.actions.setParty(request.UserId));
      const organizationName = process.env.NEXT_PUBLIC_ORGANIZATION_NAME;
      if (organizationName === 'SMC') {
        dispatch(authSlice.actions.setAuthToken(request.AuthToken));
      } else if (organizationName === 'stoxkart') {
        if (session) {
          dispatch(authSlice.actions.setAuthToken(session));
        }
      }
      if (typeof router.query.redirect === 'string') {
        const redirect = decodeURIComponent(router.query.redirect);
        if (redirect.startsWith('/')) {
          router.replace(redirect);
        }
      } else if (request.Target_App === '70') {
        router.replace('/portfolio');
      } else if (request.Target_App === '71') {
        router.replace('/backoffice');
      } else if (request.Target_App === '72') {
        router.replace('/upi');
      } else {
        router.replace('/portfolio');
      }
    } catch (err) {
      return handleError(err);
    }
  };

  React.useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (router.isReady) {
      setTimeout(() => login(router.query), 1);
    }
    return () => clearTimeout(timeout);
  }, [router.isReady]);

  return (
    <Box sx={{ height: '100vh', display: 'grid', placeItems: 'center' }}>
      <CircularProgress />
    </Box>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const cookies = cookie.parse(context.req.headers.cookie || '');
  const session = cookies.session || null;
  return { props: { session } };
}
