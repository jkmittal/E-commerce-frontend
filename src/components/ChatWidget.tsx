import { useMemo, useState } from "react"

type Message = {
  id: number
  text: string
  sender: "bot" | "user"
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi, I’m your shopping consultant. Ask me about products, delivery, stock, or offers.",
      sender: "bot",
    },
  ])

  const quickReply = (text: string) => {
    const value = text.toLowerCase()

    if (value.includes("delivery")) {
      return "Delivery is usually within 3 to 5 business days."
    }

    if (value.includes("available") || value.includes("stock")) {
      return "You can check each product card for Available or Unavailable status."
    }

    if (value.includes("cart")) {
      return "Use Add to Cart on any available product. Your selected items appear on the right side."
    }

    if (value.includes("offer") || value.includes("discount")) {
      return "Current offers can be shown through the store notification banner."
    }

    if (value.includes("hello") || value.includes("hi")) {
      return "Hello. I’m here to help you with your shopping questions."
    }

    return "Thanks for your message. For this demo, I can help with stock, delivery, cart, and product availability."
  }

  const sendMessage = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
    }

    const botMessage: Message = {
      id: Date.now() + 1,
      text: quickReply(input),
      sender: "bot",
    }

    setMessages((prev) => [...prev, userMessage, botMessage])
    setInput("")
  }

  const chatCount = useMemo(() => messages.length, [messages])

  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-popup">
          <div className="chat-header">
            <div>
              <strong>Consultant Chat</strong>
              <p>{chatCount} messages</p>
            </div>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chat-body">
            {messages.map((message) => (
              <div
                key={message.id}
                className={message.sender === "bot" ? "chat-bubble bot" : "chat-bubble user"}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="chat-input-row">
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage()
              }}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}

      <button className="chat-toggle" onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? "Close Chat" : "Consultant"}
      </button>
    </div>
  )
}

export default ChatWidget