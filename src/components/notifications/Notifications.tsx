import React, { useState } from 'react';
import { Bell, Check, X, Filter, Calendar, TrendingUp, Users, Package, MessageCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { Notification } from '../../types';

export default function Notifications() {
  const { notifications, markNotificationRead } = useApp();
  const { user } = useAuth();
  const [filter, setFilter] = useState<'all' | 'unread' | 'pool' | 'price' | 'message' | 'order'>('all');

  const userNotifications = notifications.filter(n => n.userId === user?.id);
  
  // Add more mock notifications for demo
  const allNotifications: Notification[] = [
    ...userNotifications,
    {
      id: '3',
      userId: user?.id || '',
      title: 'Pool Ready for Delivery',
      message: 'Rajasthan Vegetable Pool #1 has reached capacity and is ready for delivery',
      type: 'pool',
      read: false,
      createdAt: '2024-12-15T08:45:00Z',
    },
    {
      id: '4',
      userId: user?.id || '',
      title: 'New Message',
      message: 'Fresh Foods Ltd sent you a message about bulk order inquiry',
      type: 'message',
      read: false,
      createdAt: '2024-12-15T07:30:00Z',
    },
    {
      id: '5',
      userId: user?.id || '',
      title: 'Delivery Completed',
      message: 'Your tomato delivery to Delhi has been completed successfully',
      type: 'delivery',
      read: true,
      createdAt: '2024-12-14T16:20:00Z',
    },
    {
      id: '6',
      userId: user?.id || '',
      title: 'Quality Certificate Approved',
      message: 'Your Grade A certification for onions has been approved',
      type: 'order',
      read: true,
      createdAt: '2024-12-14T14:15:00Z',
    },
    {
      id: '7',
      userId: user?.id || '',
      title: 'Weather Alert',
      message: 'Heavy rainfall expected in your area. Protect your crops accordingly',
      type: 'order',
      read: false,
      createdAt: '2024-12-14T12:00:00Z',
    },
    {
      id: '8',
      userId: user?.id || '',
      title: 'Pool Invitation',
      message: 'Suresh Patel invited you to join Gujarat Mango Pool for better rates',
      type: 'pool',
      read: true,
      createdAt: '2024-12-13T18:30:00Z',
    }
  ];

  const filteredNotifications = allNotifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    return notification.type === filter;
  });

  const unreadCount = allNotifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'pool':
        return <Users className="h-5 w-5 text-blue-600" />;
      case 'price':
        return <TrendingUp className="h-5 w-5 text-green-600" />;
      case 'message':
        return <MessageCircle className="h-5 w-5 text-purple-600" />;
      case 'delivery':
        return <Package className="h-5 w-5 text-orange-600" />;
      case 'order':
        return <Calendar className="h-5 w-5 text-indigo-600" />;
      default:
        return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'pool':
        return 'bg-blue-50 border-blue-200';
      case 'price':
        return 'bg-green-50 border-green-200';
      case 'message':
        return 'bg-purple-50 border-purple-200';
      case 'delivery':
        return 'bg-orange-50 border-orange-200';
      case 'order':
        return 'bg-indigo-50 border-indigo-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  const markAllAsRead = () => {
    allNotifications.forEach(notification => {
      if (!notification.read) {
        markNotificationRead(notification.id);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="mt-1 text-sm text-gray-600">
            Stay updated with your farm activities and market changes
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <Check className="h-4 w-4 mr-2" />
              Mark all as read
            </button>
          )}
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Notifications</option>
              <option value="unread">Unread ({unreadCount})</option>
              <option value="pool">Pool Updates</option>
              <option value="price">Price Alerts</option>
              <option value="message">Messages</option>
              <option value="order">Orders & Delivery</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 rounded-lg bg-red-50 text-red-600 border border-red-200">
              <Bell className="h-5 w-5" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total</p>
              <p className="text-lg font-semibold text-gray-900">{allNotifications.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 rounded-lg bg-yellow-50 text-yellow-600 border border-yellow-200">
              <Bell className="h-5 w-5" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Unread</p>
              <p className="text-lg font-semibold text-gray-900">{unreadCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
              <Users className="h-5 w-5" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Pool Updates</p>
              <p className="text-lg font-semibold text-gray-900">
                {allNotifications.filter(n => n.type === 'pool').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 rounded-lg bg-green-50 text-green-600 border border-green-200">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Price Alerts</p>
              <p className="text-lg font-semibold text-gray-900">
                {allNotifications.filter(n => n.type === 'price').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {filter === 'all' ? 'All Notifications' : 
             filter === 'unread' ? 'Unread Notifications' :
             filter.charAt(0).toUpperCase() + filter.slice(1) + ' Notifications'}
          </h3>
        </div>
        
        {filteredNotifications.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-6 hover:bg-gray-50 transition-colors ${
                  !notification.read ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg border ${getNotificationColor(notification.type)}`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-sm font-medium ${
                        !notification.read ? 'text-gray-900' : 'text-gray-700'
                      }`}>
                        {notification.title}
                      </h4>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">
                          {formatTime(notification.createdAt)}
                        </span>
                        {!notification.read && (
                          <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                        )}
                      </div>
                    </div>
                    
                    <p className={`mt-1 text-sm ${
                      !notification.read ? 'text-gray-700' : 'text-gray-600'
                    }`}>
                      {notification.message}
                    </p>
                    
                    <div className="mt-3 flex items-center space-x-3">
                      {!notification.read && (
                        <button
                          onClick={() => markNotificationRead(notification.id)}
                          className="inline-flex items-center text-xs text-blue-600 hover:text-blue-500"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Mark as read
                        </button>
                      )}
                      
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        notification.type === 'pool' ? 'bg-blue-100 text-blue-800' :
                        notification.type === 'price' ? 'bg-green-100 text-green-800' :
                        notification.type === 'message' ? 'bg-purple-100 text-purple-800' :
                        notification.type === 'delivery' ? 'bg-orange-100 text-orange-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {notification.type}
                      </span>
                    </div>
                  </div>
                  
                  <button className="text-gray-400 hover:text-gray-600">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Bell className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No notifications</h3>
            <p className="mt-1 text-sm text-gray-500">
              {filter === 'unread' 
                ? "You're all caught up! No unread notifications."
                : "You don't have any notifications yet."
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
}