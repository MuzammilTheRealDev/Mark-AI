import { FiEdit } from "react-icons/fi";
import { HiOutlineX } from "react-icons/hi";
import { useDispatch } from "react-redux";
import { activateChat } from "../features/chat/ChatSlice";
import { fetchMessagesByChatId } from "../features/message/MessageAction";
import { clearMessages } from "../features/message/MessageSlice";

const Sidebar = ({ chats, onNewChat, isSidebarOpen, toggleSidebar, activeChat }) => {

    const dispatch = useDispatch();

    const handleSelectChat = (chat) => {
        dispatch(clearMessages())
        dispatch(activateChat(chat.id));
        dispatch(fetchMessagesByChatId({chatId: chat.id})); // ✅ load messages
    };
    return (
        <aside
            className={`fixed md:static top-0 left-0 overflow-y-auto h-screen w-64 app-panel sidebar-panel border rounded-none transform transition-transform duration-300 z-50
                    ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0 md:hidden"}`}
        >
            {/* Close button (Mobile) */}
            <div className="flex justify-end p-3 md:hidden">
                <button onClick={toggleSidebar} className="text-2xl">
                    <HiOutlineX />
                </button>
            </div>

            <div className="p-4 flex flex-col h-full">
                <button
                    onClick={onNewChat}
                    className="mb-4 btn-accent w-full text-left"
                >
                    <FiEdit /> New Chat
                </button>

                <div className="flex-1 overflow-y-auto sidebar-scroll space-y-1.5">
                    {chats.map((chat, idx) => {
                        const isActive = activeChat && chat === activeChat;
                        return (
                            <button
                                key={idx}
                                onClick={() => handleSelectChat(chat)}
                                aria-current={isActive ? 'true' : 'false'}
                                className={`w-full text-left px-3 py-2 flex items-center gap-3 rounded-md ${isActive ? 'bg-[rgba(0,0,0,0.06)] dark:bg-[rgba(255,255,255,0.04)] font-semibold' : 'hover:bg-[rgba(0,0,0,0.03)] dark:hover:bg-[rgba(255,255,255,0.02)]'}`}
                            >
                                <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-[var(--text)] dark:bg-[var(--text)]' : 'bg-transparent border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.04)]'}`}></span>
                                <span>{chat.title}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
