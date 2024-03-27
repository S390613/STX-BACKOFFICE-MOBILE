import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
    name: 'auth',
    initialState: {
        party: '',
        AuthToken: '',
        SecureToken: ''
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
        }
    },
});
