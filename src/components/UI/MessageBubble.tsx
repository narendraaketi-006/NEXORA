type Props = {
  sender: "user" | "ai";
  message: string;
};

export default function MessageBubble({
  sender,
  message,
}: Props) {
  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`
        max-w-[75%]
        px-6
        py-4
        rounded-3xl
        transition-all
        duration-300
        ${
          isUser
            ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white rounded-br-md shadow-lg"
            : "bg-white/10 backdrop-blur-xl border border-white/10 text-gray-100 rounded-bl-md"
        }
      `}
      >
        {message}
      </div>
    </div>
  );
}