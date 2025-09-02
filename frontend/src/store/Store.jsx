import { configureStore } from "@reduxjs/toolkit"
import UserSlice from "../features/auth/AuthSlice"
import ChatSlice from "../features/chat/ChatSlice"
import MessageSlice from "../features/message/MessageSlice"

export const Store = configureStore({
    reducer: {
        user: UserSlice,
        chat: ChatSlice,
        message: MessageSlice
    }
})