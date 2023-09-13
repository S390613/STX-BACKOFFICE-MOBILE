import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export const authSlice = createSlice({
  name: 'auth',
  initialState: {
    party: '',
  },
  reducers: {
    setParty(state, action: PayloadAction<string | undefined>) {
      state.party = action.payload || '';
    },
  },
});
