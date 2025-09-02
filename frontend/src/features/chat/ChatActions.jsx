import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/Api";

export const fetchAllChats = createAsyncThunk(
    'chat/fetchAllChats',
    async (_, { rejectWithValue }) => {
        try {
            const res = await api.get("/chat", { withCredentials: true })
            return res.data.chats
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
)

export const createChat = createAsyncThunk(
    'chat/createChat',
    async (chatData, { rejectWithValue }) => {
        try {
            const res = await api.post("/chat", chatData, { withCredentials: true })
            return res.data
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
)