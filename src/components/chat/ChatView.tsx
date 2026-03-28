import { MessageThread } from "./MessageThread";
import { ChatInput } from "./ChatInput";

export function ChatView() {
  return (
    <div className="flex flex-col h-full">
      <MessageThread />
      <ChatInput />
    </div>
  );
}
