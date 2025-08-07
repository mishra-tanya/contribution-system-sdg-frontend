import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
  fromAdmin: boolean;
  recipients?: string[];
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  sendBulkMessage: (message: string, title: string, recipients: string[]) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

// Mock initial notifications
const initialNotifications: Notification[] = [
  {
    id: '1',
    title: 'Welcome to SDG Platform',
    message: 'Thank you for joining our community! Start by uploading your first contribution.',
    type: 'info',
    timestamp: new Date().toISOString(),
    read: false,
    fromAdmin: true
  },
  {
    id: '2',
    title: 'New Feature Update',
    message: 'We have added new analytics features to help you track your impact.',
    type: 'success',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    read: false,
    fromAdmin: true
  }
];

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const sendBulkMessage = (message: string, title: string, recipients: string[]) => {
    const bulkNotification: Notification = {
      id: Date.now().toString(),
      title,
      message,
      type: 'info',
      timestamp: new Date().toISOString(),
      read: false,
      fromAdmin: true,
      recipients
    };
    
    // Add to all users' notification lists (in a real app, this would be handled by the backend)
    setNotifications(prev => [bulkNotification, ...prev]);
  };

  const value = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    sendBulkMessage
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
