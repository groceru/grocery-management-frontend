import { useState, useEffect, useRef } from 'react'
import { MessageCircle, Send, Headphones } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function CustomerChat() {

    const { user, chats, setChats } = useStore()

    const [message, setMessage] = useState('')
    const bottomRef = useRef(null)

    const customerId = user?.id || user?.email || user?.username

    const conversation = chats.find(
        chat => chat.customerId === customerId
    )

    const messages = conversation?.messages || []

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const sendMessage = (e) => {
        e.preventDefault()

        const text = message.trim()

        if (!text) return

        const newMessage = {
            id: Date.now(),
            text,
            sender: 'CUSTOMER',
            time: new Date().toLocaleString()
        }

        setChats(current => {
            const existing = current.find(
                chat => chat.customerId === customerId
            )

            if (existing) {
                return current.map(chat =>
                    chat.customerId === customerId
                        ? {
                            ...chat,
                            messages: [...chat.messages, newMessage],
                            lastMessage: text,
                            updatedAt: new Date().toISOString()
                        }
                        : chat
                )
            }

            return [
                ...current,
                {
                    customerId,
                    customerName: user?.firstname
                        ? `${user.firstname} ${user.lastname || ''}`.trim()
                        : user?.username || 'Customer',
                    customerEmail: user?.email || '',
                    messages: [newMessage],
                    lastMessage: text,
                    updatedAt: new Date().toISOString()
                }
            ]
        })

        setMessage('')
    }

    if (!user) {
        return (
            <div className="container chat-login-message">
                <MessageCircle size={45} />
                <h2>Please login to contact us</h2>
                <p>Login to chat with our shopkeeper.</p>
                <a href="/login" className="primary-btn">Login</a>
            </div>
        )
    }

    return (
        <main className="customer-chat-page">

            <div className="customer-chat-container">

                <div className="customer-chat-header">
                    <div className="chat-header-icon">
                        <Headphones size={25} />
                    </div>

                    <div>
                        <h2>Customer Support</h2>
                        <p>Chat directly with our shopkeeper</p>
                    </div>

                    <span className="chat-online">
                        <span></span> Available
                    </span>
                </div>

                <div className="customer-chat-body">

                    {messages.length === 0 && (
                        <div className="chat-welcome">
                            <MessageCircle size={48} />
                            <h3>Welcome to FreshCart Support!</h3>
                            <p>
                                Have a question about products, orders or delivery?
                                Send us a message. Our shopkeeper will reply here.
                            </p>
                        </div>
                    )}

                    {messages.map(item => (

                        <div
                            key={item.id}
                            className={`chat-message-row ${
                                item.sender === 'CUSTOMER'
                                    ? 'customer-message-row'
                                    : 'admin-message-row'
                            }`}
                        >

                            <div className="chat-message-bubble">
                                <p>{item.text}</p>
                                <small>{item.time}</small>
                            </div>

                        </div>

                    ))}

                    <div ref={bottomRef}></div>

                </div>

                <form className="customer-chat-input" onSubmit={sendMessage}>

                    <input
                        type="text"
                        placeholder="Type your message..."
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                    />

                    <button type="submit" disabled={!message.trim()}>
                        <Send size={19} />
                        Send
                    </button>

                </form>

            </div>

        </main>
    )
}