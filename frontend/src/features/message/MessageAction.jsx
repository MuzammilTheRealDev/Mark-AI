import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/Api";

export const fetchMessagesByChatId = createAsyncThunk(
    'message/fetchMessages',
    async ({ chatId }, { rejectWithValue }) => {
        try {
            const res = await api.get(`/chat/${chatId}`, { withCredentials: true })
            return res.data.messages
        } catch (error) {
            return rejectWithValue("Failed to fetch chats", error)
        }
    }
)