import { useForm } from "react-hook-form";
import { FiSend } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const InputField = ({ onSend,disabled }) => {

    const { register, handleSubmit, reset, formState: { errors } } = useForm()
    const dispatch = useDispatch()
    const navigate = useNavigate()


    const onSubmission = async (data) => {
        try {
            onSend(data.content)
            console.log(data);
            reset()

        } catch (error) {
            console.log("Message send failed: ", error);
        }

    };

    return (
        <form onSubmit={handleSubmit(onSubmission)} className="p-4 bg-transparent border-t border-[var(--border)]">
            <div className="max-w-4xl mx-auto flex gap-3 items-center">
                <div className="flex-1">
                    <input
                        type="text"
                        {...register('content')}
                        placeholder={disabled ? "Connecting..." : "Type a message..."}
                        disabled={disabled} className="w-full px-4 py-3 rounded-full bg-transparent border border-[var(--border)] text-[var(--text)] placeholder:muted outline-none focus:shadow-[0_0_0_4px_rgba(0,0,0,0.04)] transition"
                    />
                </div>
                <button type="submit" className="flex items-center gap-2 px-4 py-2 rounded-full btn-accent">
                    <FiSend />
                    <span className="hidden sm:inline">Send</span>
                </button>
            </div>
        </form>
    );
};

export default InputField;
