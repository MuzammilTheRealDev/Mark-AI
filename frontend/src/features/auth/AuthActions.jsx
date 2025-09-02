import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/Api";

export const createUser = createAsyncThunk(
    'auth/createUser',
    async (data, { rejectWithValue }) => {
        try {
            const res = await api.post('/auth/register', data, { withCredentials: true });
            return res.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
)

export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (data, { rejectWithValue }) => {
        try {
            const res = await api.post('/auth/login', data, { withCredentials: true })
            return res.data
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
)

export const logoutUser = createAsyncThunk(
    'auth/logoutUser',
    async (_, { rejectWithValue }) => {
        try {
            const res = await api.post('/auth/logout', {}, { withCredentials: true })
            return res.data
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
)

export const fetchCurrentUser = createAsyncThunk(
    'auth/fetchCurrentUser',
    async (_, { rejectWithValue }) => {
        try {
            const res = await api.get('/auth/me', { withCredentials: true })
            return res.data
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
)