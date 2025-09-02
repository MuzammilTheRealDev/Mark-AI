import { createSlice } from "@reduxjs/toolkit";
import { fetchMessagesByChatId } from "./MessageAction";
import { replaceChatId } from "../chat/ChatSlice";

const initialState = {
    loading: false,
    error: null,
    messages: []
}

const MessageSlice = createSlice({
    name: "message",
    initialState,
    reducers: {
        addMessage: (state, action) => {
            const { chatId, content } = action.payload;
            state.messages.push({ chatId, ...content });
        },

        clearMessages: (state) => {
            state.messages = [];
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMessagesByChatId.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchMessagesByChatId.fulfilled, (state, action) => {
                state.loading = false;
                state.messages = action.payload;
            })
            .addCase(fetchMessagesByChatId.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            .addCase(replaceChatId, (state, action) => {
                const { oldId, newId } = action.payload;
                state.messages = state.messages.map(msg =>
                    msg.chatId === oldId ? { ...msg, chatId: newId } : msg
                );
            });
}
})

export default MessageSlice.reducer
export const { addMessage, clearMessages } = MessageSlice.actions