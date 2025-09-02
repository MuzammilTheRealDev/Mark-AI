import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import { fetchAllChats } from "./ChatActions";

const initialState = {
    chats: [],
    loading: false,
    error: null,
    activeChatId: null
}

const ChatSlice = createSlice({
    name: "chat",
    initialState,
    reducers: {
        createTempChat: (state) => {
            const tempId = uuidv4();
            state.chats.unshift({
                id: tempId,
                title: "New Chat",
                isTemp: true,
            });
            state.activeChatId = tempId;
        },
        activateChat: (state, action) => {
            state.activeChatId = action.payload
        },
        updateChatTitle: (state, action) => {
            const { chatId, title } = action.payload
            const chat = state.chats.find(c => c.id === chatId)
            if (chat) {
                // Only update if it's still a temp/default title
                if (chat.isTemp || chat.title === "New Chat") {
                    chat.title = title;
                    chat.isTemp = false;
                }
            }
        },
        replaceChatId: (state, action) => {
            const { oldId, newId } = action.payload;
            const chat = state.chats.find(c => c.id === oldId);
            if (chat) {
                chat.id = newId;
                state.activeChatId = newId;
            }
        },
        updateChatActivity: (state, action) => {
            const { chatId } = action.payload;
            const chat = state.chats.find(c => c.id === chatId);
            if (chat) {
                chat.lastActivity = new Date().toISOString();
                // Move this chat to the top
                state.chats = [
                    chat,
                    ...state.chats.filter(c => c.id !== chatId)
                ];
            }
        },



    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllChats.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchAllChats.fulfilled, (state, action) => {
                state.loading = false;
                state.chats = action.payload.map(chat => ({
                    id: chat._id,              // 👈 normalize here
                    title: chat.title,
                    ...chat,                   // keep other props
                }));
            })
            .addCase(fetchAllChats.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })

    }
})

export const { createTempChat, activateChat, updateChatTitle, replaceChatId, updateChatActivity } = ChatSlice.actions
export default ChatSlice.reducer