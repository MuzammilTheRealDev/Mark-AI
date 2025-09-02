import { FiEdit } from "react-icons/fi";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";

const ChatBox = ({ onNewChat }) => {
    const { messages, loading } = useSelector((state) => state.message);
    const [copiedIdx, setCopiedIdx] = useState(null);
    const { activeChatId } = useSelector((state) => state.chat);
    const chatMessages = messages.filter(msg => msg.chatId === activeChatId);

    const scrollRef = useRef(null);

    const isEmpty = !chatMessages || chatMessages.length === 0;

    // const isEmpty = !messages || messages.length === 0;


    const handleCopy = (text, idx) => {
        navigator.clipboard.writeText(text);
        setCopiedIdx(idx);
        setTimeout(() => setCopiedIdx(null), 1500); // reset after 1.5s
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    if (loading) return <div className="p-8">Loading messages...</div>;


    return (
        <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto sidebar-scroll h-screen p-8 text-[var(--text)]">
            {isEmpty ? (
                <div className="mx-auto my-24 max-w-2xl text-center">
                    <div className="p-6">
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-3 dark:gradient-text drop-shadow-xl">
                            Welcome to Mark AI
                        </h2>
                        <p className="text-base muted mb-6">
                            Start a new chat to explore the assistant — minimal, fast, and private.
                        </p>
                        <div className="flex justify-center gap-3">
                            <button onClick={onNewChat} className="btn-accent !px-6">
                                <FiEdit /> New Chat
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col gap-4 max-w-[85%] mx-auto">
                    {chatMessages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`max-w-[75%] wrap-break-word p-4 rounded-2xl leading-snug prose prose-sm dark:prose-invert
                                ${msg.role === "user"
                                    ? "self-end ml-auto bg-[rgba(0,0,0,0.06)] dark:bg-[rgba(255,255,255,0.04)] text-[var(--text)]"
                                    : "self-start app-panel border"
                                }`}
                        >
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    pre({ children }) {
                                        // wrapper for block code (so <pre> doesn’t end up inside <p>)
                                        return <div className="my-4">{children}</div>;
                                    },
                                    code({ inline, className, children, ...props }) {
                                        const match = /language-(\w+)/.exec(className || "");
                                        const codeString = String(children).replace(/\n$/, "");

                                        if (!inline && match) {
                                            return (
                                                <div className="relative group my-2">
                                                    <SyntaxHighlighter
                                                        style={atomOneDark}
                                                        language={match[1]}
                                                        PreTag="div" // ✅ safe, inside wrapper div not <p>
                                                        className="rounded-lg !p-4 sidebar-scroll"
                                                        {...props}
                                                    >
                                                        {codeString}
                                                    </SyntaxHighlighter>

                                                    {/* Copy button */}
                                                    <button
                                                        onClick={() => handleCopy(codeString, idx)}
                                                        className="absolute top-2 right-2 text-xs bg-gray-700 text-white px-2 py-1 rounded opacity-70 hover:opacity-100 transition"
                                                    >
                                                        {copiedIdx === idx ? "Copied!" : "Copy"}
                                                    </button>
                                                </div>
                                            );
                                        }

                                        // inline <code>
                                        return (
                                            <code className="bg-gray-200 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">
                                                {children}
                                            </code>
                                        );
                                    },
                                }}
                            >
                                {typeof msg.content === "string"
                                    ? msg.content
                                    : msg.content?.text || ""}
                            </ReactMarkdown>

                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ChatBox;
