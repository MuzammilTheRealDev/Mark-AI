import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import ChatBox from "../../components/ChatBox";
import InputField from "../../components/InputField";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";
import {
    activateChat,
    createTempChat,
    replaceChatId,
    updateChatActivity,
    updateChatTitle,
} from "../../features/chat/ChatSlice";
import { fetchAllChats } from "../../features/chat/ChatActions";
import { addMessage, clearMessages } from "../../features/message/MessageSlice";

const Home = () => {
    const dispatch = useDispatch();
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const { chats, activeChatId } = useSelector((state) => state.chat);
    const { messages } = useSelector((state) => state.message);
    const activeChat = chats.find((c) => c.id === activeChatId);

    useEffect(() => {
        dispatch(fetchAllChats()).then(() => {
            // ✅ After fetching chats, always create a fresh temp chat
            dispatch(createTempChat());
        });
    }, [dispatch]);


    useEffect(() => {
        if (!activeChatId && chats.length === 0) {
            dispatch(createTempChat());
        }
    }, [activeChatId, chats, dispatch]);

    useEffect(() => {
        const tempSocket = io("http://localhost:3000", {
            withCredentials: true,
        });

        tempSocket.on("connect", () => {
            setIsConnected(true);
            console.log("Socket connected:", tempSocket.id);
        });

        tempSocket.on("disconnect", () => {
            setIsConnected(false);
            console.log("Socket disconnected");
        });

        // ✅ replace temp chat ID
        tempSocket.on("chat-created", ({ oldId, newId }) => {
            dispatch(replaceChatId({ oldId, newId }));
            console.log(`Chat ID replaced: ${oldId} → ${newId}`);
        });

        // ✅ AI response
        tempSocket.on("ai-response", ({ chatId, content }) => {
            // dispatch(updateChatTitle({ chatId, title: "Updating..." }));

            dispatch(
                addMessage({
                    chatId,
                    content: { role: "model", content },
                })
            );
            dispatch(updateChatActivity({ chatId }));

        });

        tempSocket.on("chat-title-updated", ({ chatId, title }) => {
            dispatch(updateChatTitle({ chatId, title }));
        });

        setSocket(tempSocket);
        return () => tempSocket.disconnect();
    }, [dispatch]);

    const createNewChat = () => {
        const activeMessages = messages.filter(msg => msg.chatId === activeChatId);

        if (!activeMessages || activeMessages.length === 0) {
            // Do nothing – just keep the current empty chat
            dispatch(activateChat(activeChatId));
            return;
        }

        dispatch(clearMessages())
        dispatch(createTempChat());
    };

    const handleSend = (message) => {
        if (!activeChat || !socket || !isConnected) {
            console.error("Cannot send message: Socket not connected or no active chat");
            return;
        }

        dispatch(
            addMessage({
                chatId: activeChat.id,
                content: { role: "user", content: message },
            })
        );

        dispatch(updateChatActivity({ chatId: activeChat.id }));


        socket.emit("ai-message", {
            chatId: activeChat.id,
            content: message,
        });
    };

    return (
        <div className="flex !h-screen bg-lightBg dark:bg-darkBg">
            {/* Sidebar */}
            {isSidebarOpen && (
                <Sidebar
                    chats={chats}
                    onNewChat={createNewChat}
                    onSelectChat={(chat) => dispatch(activateChat(chat.id))}
                    activeChat={activeChat}
                    isSidebarOpen={isSidebarOpen}
                    toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                />
            )}

            {/* Main Chat Area */}
            <div className="flex flex-col flex-1 duration-300 overflow-x-hidden">
                <Navbar
                    toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                    isSidebarOpen={isSidebarOpen}
                />
                {/* ✅ ChatBox no longer gets messages as prop */}
                <ChatBox onNewChat={createNewChat} />
                <InputField onSend={handleSend} disabled={!isConnected} />
            </div>
        </div>
    );
};

export default Home;
