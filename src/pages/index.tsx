import { Box, CircularProgress } from '@mui/material';
import axios from 'axios';
import { useRouter } from 'next/router';
import React from 'react';
import { useDispatch } from 'store';
import { authSlice } from 'store/auth.slice';
import { LoginRequest } from 'types/auth';
import { handleError } from 'utils/error';

export default function Home() {
  const router = useRouter();
  const dispatch = useDispatch();

  const login = async (request: LoginRequest) => {
    try {
      if (!request.UserId) {
        router.replace('/404');
        return;
      }
      if (process.env.NEXT_PUBLIC_BYPASS_LOGIN === '1') {
        request.UserId ??= '';
      }
      await axios.post('/api/login', request, { withCredentials: true });
      dispatch(authSlice.actions.setParty(request.UserId));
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
