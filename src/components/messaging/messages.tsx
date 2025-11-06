import React, { useState } from 'react';
import { Send, Search, Phone, Video, MoreVertical, Paperclip, Smile } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Message } from '../../types';

export default function Messages() {
  const { messages, sendMessage } = useApp();
  const { user } = useAuth();
  const [selectedContact, setSelectedContact] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock contacts data
  const contacts = [
    {
      id: '1',
      name: 'Ramesh Kumar',
      type: 'farmer',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
      lastMessage: 'The tomatoes are ready for harvest!',
      lastMessageTime: '2 min ago',
      unread: 2,
      online: true
    },
    {
      id: '2',
      name: 'Fresh Foods Ltd',
      type: 'buyer',
      avatar: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
      lastMessage: 'Can you deliver 500kg by Friday?',
      lastMessageTime: '1 hour ago',
      unread: 0,
      online: false
    },
    {
      id: '3',
      name: 'Suresh Patel',
      type: 'farmer',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
      lastMessage: 'Pool delivery scheduled for tomorrow',
      lastMessageTime: '3 hours ago',
      unread: 1,
      online: true
    },
    {
      id: '4',
      name: 'Green Grocers',
      type: 'buyer',
      avatar: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
      lastMessage: 'Quality looks excellent, proceeding with order',
      lastMessageTime: '1 day ago',
      unread: 0,
      online: false
    }
  ];

  // Mock conversation messages
  const conversationMessages: Message[] = [
    {
      id: '1',
      senderId: selectedContact || '1',
      senderName: 'Ramesh Kumar',
      senderType: 'farmer',
      receiverId: user?.id || '',
      content: 'Hello! I saw your interest in our tomato harvest.',
      type: 'text',
      timestamp: '2024-12-15T10:30:00Z',
      read: true
    },
    {
      id: '2',
      senderId: user?.id || '',
      senderName: user?.name || '',
      senderType: user?.type || 'farmer',
      receiverId: selectedContact || '1',
      content: 'Yes, I\'m interested. What\'s the quality grade and quantity available?',
      type: 'text',
      timestamp: '2024-12-15T10:32:00Z',
      read: true
    },
    {
      id: '3',
      senderId: selectedContact || '1',
      senderName: 'Ramesh Kumar',
      senderType: 'farmer',
      receiverId: user?.id || '',
      content: 'We have 500kg of Grade A tomatoes. Fresh harvest from yesterday. Price is ₹25/kg.',
      type: 'text',
      timestamp: '2024-12-15T10:35:00Z',
      read: true
    },
    {
      id: '4',
      senderId: user?.id || '',
      senderName: user?.name || '',
      senderType: user?.type || 'farmer',
      receiverId: selectedContact || '1',
      content: 'That sounds good. Can you join our delivery pool to Delhi? It would save costs for both of us.',
      type: 'text',
      timestamp: '2024-12-15T10:38:00Z',
      read: true
    },
    {
      id: '5',
      senderId: selectedContact || '1',
      senderName: 'Ramesh Kumar',
      senderType: 'farmer',
      receiverId: user?.id || '',
      content: 'Absolutely! Pool delivery is perfect. When is the scheduled delivery?',
      type: 'text',
      timestamp: '2024-12-15T10:40:00Z',
      read: false
    }
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedContactData = contacts.find(c => c.id === selectedContact);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedContact) return;

    sendMessage({
      senderId: user?.id || '',
      senderName: user?.name || '',
      senderType: user?.type || 'farmer',
      receiverId: selectedContact,
      content: newMessage,
      type: 'text',
      read: false
    });

    setNewMessage('');
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="h-[calc(100vh-8rem)] bg-white rounded-lg shadow-sm border border-gray-200 flex">
      {/* Contacts Sidebar */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedContact(contact.id)}
              className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                selectedContact === contact.id ? 'bg-green-50 border-green-200' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  {contact.online && (
                    <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-400 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {contact.name}
                    </h3>
                    <span className="text-xs text-gray-500">{contact.lastMessageTime}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">{contact.lastMessage}</p>
                    {contact.unread > 0 && (
                      <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-green-600 rounded-full">
                        {contact.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center mt-1">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      contact.type === 'farmer' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {contact.type === 'farmer' ? '🌾 Farmer' : '🏢 Buyer'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedContact ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={selectedContactData?.avatar}
                      alt={selectedContactData?.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    {selectedContactData?.online && (
                      <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-400 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {selectedContactData?.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {selectedContactData?.online ? 'Online' : 'Last seen 2 hours ago'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                    <Phone className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                    <Video className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {conversationMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.senderId === user?.id
                        ? 'bg-green-600 text-white'
                        : 'bg-white text-gray-900 border border-gray-200'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.senderId === user?.id ? 'text-green-100' : 'text-gray-500'
                    }`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                <button
                  type="button"
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
                >
                  <Paperclip className="h-5 w-5" />
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <Smile className="h-5 w-5" />
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                <Send className="h-12 w-12" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">
                Choose a contact from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}