import { useEffect, useRef, useState } from 'react'
import {
    MessageCircle,
    Send,
    Search,
    User,
    ArrowLeft,
    Headphones
} from 'lucide-react'

import AdminLayout from './AdminLayout'
import { useStore } from '../context/StoreContext'

export default function AdminChat() {

    const { chats, setChats } = useStore()

    const [selectedId, setSelectedId] = useState(null)
    const [message, setMessage] = useState('')
    const [search, setSearch] = useState('')

    const bottomRef = useRef(null)

    const filteredChats = chats.filter(chat =>
        (chat.customerName || 'Customer')
            .toLowerCase()
            .includes(search.toLowerCase()) ||
        (chat.customerEmail || '')
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    const selectedChat = chats.find(
        chat => chat.customerId === selectedId
    )

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [selectedChat?.messages])

    const sendReply = e => {
        e.preventDefault()

        const text = message.trim()

        if (!text || !selectedChat) return

        const newMessage = {
            id: Date.now(),
            text,
            sender: 'ADMIN',
            time: new Date().toLocaleString()
        }

        setChats(current =>
            current.map(chat =>
                chat.customerId === selectedId
                    ? {
                        ...chat,
                        messages: [...chat.messages, newMessage],
                        lastMessage: text,
                        updatedAt: new Date().toISOString()
                    }
                    : chat
            )
        )

        setMessage('')
    }

    return (
        <AdminLayout
            title="Customer Support"
            subtitle="Communicate directly with your customers."
        >

            <div className="admin-chat-container">

                {/* LEFT SIDEBAR */}

                <div className={`admin-chat-sidebar ${selectedId ? 'mobile-hidden' : ''}`}>

                    <div className="admin-chat-sidebar-heading">
                        <h3>Conversations</h3>
                        <span>{chats.length}</span>
                    </div>

                    <div className="admin-chat-search">
                        <Search size={17} />
                        <input
                            type="text"
                            placeholder="Search customers..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="admin-chat-list">

                        {filteredChats.length > 0 ? (

                            filteredChats.map(chat => (

                                <button
                                    type="button"
                                    key={chat.customerId}
                                    className={`admin-chat-contact ${
                                        selectedId === chat.customerId
                                            ? 'active'
                                            : ''
                                    }`}
                                    onClick={() => setSelectedId(chat.customerId)}
                                >

                                    <div className="chat-avatar">
                                        <User size={20} />
                                    </div>

                                    <div className="chat-contact-info">
                                        <strong>{chat.customerName || 'Customer'}</strong>

                                        <p>{chat.lastMessage || 'No messages yet'}</p>
                                    </div>

                                </button>

                            ))

                        ) : (

                            <div className="admin-chat-empty">
                                <MessageCircle size={35} />
                                <p>No conversations found.</p>
                            </div>

                        )}

                    </div>

                </div>


                {/* RIGHT CHAT WINDOW */}

                <div className={`admin-chat-window ${selectedId ? 'mobile-visible' : ''}`}>

                    {selectedChat ? (

                        <>

                            <div className="admin-chat-header">

                                <button
                                    type="button"
                                    className="chat-back-btn"
                                    onClick={() => setSelectedId(null)}
                                >
                                    <ArrowLeft size={20} />
                                </button>

                                <div className="chat-avatar">
                                    <User size={20} />
                                </div>

                                <div>
                                    <h3>{selectedChat.customerName || 'Customer'}</h3>
                                    <p>{selectedChat.customerEmail || 'Customer support conversation'}</p>
                                </div>

                            </div>


                            <div className="admin-chat-messages">

                                {selectedChat.messages.map(item => (

                                    <div
                                        key={item.id}
                                        className={`chat-message-row ${
                                            item.sender === 'ADMIN'
                                                ? 'customer-message-row'
                                                : 'admin-message-row'
                                        }`}
                                    >

                                        <div className="chat-message-bubble">

                                            <p>{item.text}</p>

                                            <small>
                                                {item.sender === 'ADMIN'
                                                    ? 'You'
                                                    : selectedChat.customerName}
                                                {' · '}
                                                {item.time}
                                            </small>

                                        </div>

                                    </div>

                                ))}

                                <div ref={bottomRef}></div>

                            </div>


                            <form
                                className="admin-chat-input"
                                onSubmit={sendReply}
                            >

                                <input
                                    type="text"
                                    placeholder="Type your reply..."
                                    value={message}
                                    onChange={e => setMessage(e.target.value)}
                                />

                                <button
                                    type="submit"
                                    disabled={!message.trim()}
                                >
                                    <Send size={18} />
                                    Send
                                </button>

                            </form>

                        </>

                    ) : (

                        <div className="admin-chat-welcome">

                            <div className="admin-chat-welcome-icon">
                                <Headphones size={42} />
                            </div>

                            <h2>FreshCart Customer Support</h2>

                            <p>
                                Select a customer conversation to read
                                messages and reply.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </AdminLayout>
    )
}