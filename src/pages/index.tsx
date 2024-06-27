import { Box, CircularProgress } from '@mui/material';
import axios from 'axios';
import cookie from 'cookie';
import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import React from 'react';
import { store, useDispatch } from 'store';
import { authSlice } from 'store/auth.slice';
import { appSlice } from 'store/app.slice';
import { LoginRequest } from 'types/auth';
import { handleError } from 'utils/error';

interface HomeProps {
    session: string | null;
    SecureToken: string | null
}

export default function Home({ session, SecureToken  }: HomeProps) {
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
            const odinSessionToken = request.OdinSessionToken;
            if (organizationName === 'SMC') {
                if (odinSessionToken) {
                    dispatch(authSlice.actions.setOdinSessionToken(odinSessionToken));
                } else {
                    dispatch(authSlice.actions.setAuthToken(request.AuthToken));
                }
            } else if (organizationName === 'stoxkart') {
                if (session) {
                    dispatch(authSlice.actions.setAuthToken(session));
                } else if (request.SecureToken) {
                    const decodedSecureToken = decodeURIComponent(request.SecureToken);
                    dispatch(authSlice.actions.setSecureToken(decodedSecureToken))
                } else if (SecureToken) {
                    const decodedSecureToken = decodeURIComponent(SecureToken);
                    dispatch(authSlice.actions.setSecureToken(decodedSecureToken))
                }
            }
            const isDarkTheme = router.query.isDarkTheme === 'true';
            dispatch(appSlice.actions.setTheme(isDarkTheme ? 'dark' : 'light'));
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
    let session: string | null = cookies.session || null;
    let SecureToken: string | null = null
    if (!session) {
        const secureTokenHeader = context.req.headers['securetoken'];
        console.log('secure Header Token from mobile', secureTokenHeader);
        const secureToken = Array.isArray(secureTokenHeader) ? secureTokenHeader[0] : secureTokenHeader;
        SecureToken = secureToken || null;
    }
    console.log('session value', session);
    return { props: { session, SecureToken } };
}
