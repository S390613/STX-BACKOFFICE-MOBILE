import { Box, CircularProgress } from '@mui/material';
import axios from 'axios';
import cookie from 'cookie';
import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { authSlice } from 'store/auth.slice';
import { appSlice } from 'store/app.slice';
import { LoginRequest } from 'types/auth';
import { handleError } from 'utils/error';

interface HomeProps {
    session: string | null;
    SecureToken: string | null;
    OdinSessionToken: string | null;
}

const SESSION_STORAGE_KEY = 'sessionData';
const SESSION_EXPIRY_TIME = 30 * 60 * 1000; // 30 minutes in milliseconds

export default function Home({ session, SecureToken, OdinSessionToken }: HomeProps) {
    const router = useRouter();
    const dispatch = useDispatch();

    const storeSessionData = (data: any) => {
        const existingData = localStorage.getItem(SESSION_STORAGE_KEY);
        if (!existingData) {
            const sessionData = {
                ...data,
                timestamp: new Date().getTime(),
            };
            localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData));
        }
    };

    const getSessionData = (query: any) => {
        const currentTime = new Date().getTime();

        if (query.UserId || query.SecureToken || query.OdinSessionToken) {
            const newSessionData = {
                ...query,
                timestamp: currentTime,
            };
            localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newSessionData));
            return newSessionData;
        }

        const sessionData = localStorage.getItem(SESSION_STORAGE_KEY);
        if (sessionData) {
            const parsedData = JSON.parse(sessionData);
            if (currentTime - parsedData.timestamp < SESSION_EXPIRY_TIME) {
                return parsedData;
            } else {
                localStorage.removeItem(SESSION_STORAGE_KEY);
            }
        }
        return null;
    };

    const login = async (request: LoginRequest) => {
        try {
            request.UserId = request.userID || request.UserId;
            request.Target_App = request.Target_App || '71';
            if (!request.UserId || request.UserId.length > 10 || !/^[A-Za-z0-9]*$/.test(request.UserId)) {
                router.replace('/404');
                return;
            }
            if (request.Target_App && (request.Target_App.length > 2 || !/^[0-9]*$/.test(request.Target_App))) {
                router.replace('/404');
                return;
            }
            if(request.DeploymentEnv){
                dispatch(authSlice.actions.setDeploymentEnv(request.DeploymentEnv));
            }
            if(request.Platform){
                dispatch(authSlice.actions.setPlatform(request.Platform));
            }
            console.log('request', request);
            dispatch(authSlice.actions.setParty(request.UserId));
            const organizationName = process.env.NEXT_PUBLIC_ORGANIZATION_NAME;
            const odinSessionToken = request.OdinSessionToken || OdinSessionToken;
            if (organizationName === 'SMC') {
                if (odinSessionToken) {
                    dispatch(authSlice.actions.setOdinSessionToken(odinSessionToken));
                } else {
                    dispatch(authSlice.actions.setAuthToken(request.AuthToken));
                }
            } else if (organizationName === 'stoxkart') {
                if (session) {
                    dispatch(authSlice.actions.setAuthToken(session));
                } else if(request.AuthToken){
                    dispatch(authSlice.actions.setAuthToken(request.AuthToken));
                } else if (request.SecureToken) {
                    const decodedSecureToken = decodeURIComponent(request.SecureToken);
                    dispatch(authSlice.actions.setSecureToken(decodedSecureToken));
                } else if (SecureToken) {
                    const decodedSecureToken = decodeURIComponent(SecureToken);
                    dispatch(authSlice.actions.setSecureToken(decodedSecureToken));
                } else if (request.Source?.toLowerCase() === 'xts'){
                    dispatch(authSlice.actions.setAuthToken(request.AuthToken));
                } else if (request.Source?.toLowerCase() === 'partner-portal'){
                    dispatch(authSlice.actions.setAuthToken(request.AuthToken));
                    dispatch(authSlice.actions.setBDRCode(request.BDRCode));
                } else {
                    // This is default case for XTS, as currently we'll receice the userID and token params in the URL. 
                    // That is mapped to party and authToken respectively in above code.
                    dispatch(authSlice.actions.setAuthToken(request.token));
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
            storeSessionData(request);
        } catch (err) {
            return handleError(err);
        }
    };

    React.useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (router.isReady) {
            const sessionData = getSessionData(router.query);
            if (sessionData) {
                login(sessionData);
            } else {
                setTimeout(() => login({
                    ...router.query,
                    SessionId: session ?? undefined,
                    SecureToken: SecureToken ?? undefined,
                    OdinSessionToken: OdinSessionToken ?? undefined
                }), 1);
            }
        }
        return () => clearTimeout(timeout);
    }, [router.isReady, session, SecureToken, OdinSessionToken]);

    return (
        <Box sx={{ height: '100vh', display: 'grid', placeItems: 'center' }}>
            <CircularProgress />
        </Box>
    );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
    const cookies = cookie.parse(context.req.headers.cookie || '');
    let session: string | null = cookies.session || null;
    let SecureToken: string | null = null;
    let OdinSessionToken: string | null = null;

    if (!session) {
        const secureTokenHeader = context.req.headers['securetoken'];
        console.log('secure Header Token from mobile header', secureTokenHeader);
        const secureToken = Array.isArray(secureTokenHeader) ? secureTokenHeader[0] : secureTokenHeader;
        SecureToken = secureToken || null;

        if (!SecureToken) {
            const odinSessionTokenHeader = context.req.headers['odinsessiontoken'];
            console.log('Odin Session Token from mobile header', odinSessionTokenHeader);
            const odinSessionToken = Array.isArray(odinSessionTokenHeader) ? odinSessionTokenHeader[0] : odinSessionTokenHeader;
            OdinSessionToken = odinSessionToken || null;
        }
    }

    console.log('session value', session);
    return { props: { session, SecureToken, OdinSessionToken } };
}