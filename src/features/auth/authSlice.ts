import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";

export const loginUser = createAsyncThunk (
    'auth/login',
    async (data,api) => {
        try {
        const res = await axios.post('https://dummyjson.com/auth/login',data);
        localStorage.setItem('token', res.data.accessToken);
        return res.data;
        }catch(error){
            const err = error as AxiosError<{message: string}>
            return api.rejectWithValue(err.response?.data?.message)
        }
    }
);

const initialState = {
    user: null,
    token: localStorage.getItem('token'),
    error: null,
    loading: false,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem('token');
        }
    },

    extraReducers: (builder) => {
        builder
        .addCase(loginUser.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(loginUser.fulfilled, (state,action) => {
            state.loading = false;
            state.user = action.payload;
            state.token = action.payload.accessToken;
            state.error = null;
        })
        .addCase(loginUser.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
})


export const { logout } = authSlice.actions;
export default authSlice.reducer;