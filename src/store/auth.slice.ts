import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
    name: 'auth',
    initialState: {
        party: '',
        AuthToken: '',
        SecureToken: '',
        OdinSessionToken: '',
        BDRCode: '',
        DeploymentEnv: '',
    },
    reducers: {
        setParty(state, action: PayloadAction<string | undefined>) {
            state.party = action.payload?.toUpperCase() || '';
        },
        setAuthToken(state, action: PayloadAction<string | undefined>) { // Add this action
            state.AuthToken = action.payload || '';
        },
        setSecureToken(state, action: PayloadAction<string | undefined>) { // Add this action
            state.SecureToken = action.payload || '';
        },
        setOdinSessionToken(state, action: PayloadAction<string | undefined>) {
            state.OdinSessionToken = action.payload || '';
        },
        setBDRCode(state, action: PayloadAction<string | undefined>) {
            state.BDRCode = action.payload || '';
        },
        setDeploymentEnv(state, action: PayloadAction<string | undefined>) {
            state.DeploymentEnv = action.payload || '';
        },
    },
});
