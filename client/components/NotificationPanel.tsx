import { useState } from 'react';
import { 
  Bell, 
  X, 
  Check, 
  Trash2, 
  CheckCheck, 
  Info, 
  AlertCircle, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNotifications } from '@/contexts/NotificationContext';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationPanel({ isOpen, onClose }: NotificationPanelProps) {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications();

  if (!isOpen) return null;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 lg:w-5 h-4 lg:h-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 lg:w-5 h-4 lg:h-5 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="w-4 lg:w-5 h-4 lg:h-5 text-red-500" />;
      default:
        return <Info className="w-4 lg:w-5 h-4 lg:h-5 text-blue-500" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-4 lg:pt-16 px-4 bg-black/20 backdrop-blur-sm">
      <Card className="w-full max-w-md lg:max-w-lg bg-white/95 backdrop-blur-md border-0 shadow-2xl max-h-[90vh] lg:max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-3 lg:p-4 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex items-center gap-2 lg:gap-3 flex-1 min-w-0">
            <div className="w-6 lg:w-8 h-6 lg:h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Bell className="w-3 lg:w-4 h-3 lg:h-4 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-base lg:text-lg font-semibold text-gray-900 truncate">Notifications</h2>
              {unreadCount > 0 && (
                <p className="text-xs lg:text-sm text-gray-600">{unreadCount} unread</p>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-1 lg:gap-2 flex-shrink-0">
            {unreadCount > 0 && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={markAllAsRead}
                className="text-purple-600 hover:text-purple-700 text-xs lg:text-sm px-2 lg:px-3"
              >
                <CheckCheck className="w-3 lg:w-4 h-3 lg:h-4 mr-1" />
                <span className="hidden sm:inline">Mark all read</span>
                <span className="sm:hidden">Mark read</span>
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={onClose} className="p-1 lg:p-2">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)] lg:max-h-[calc(80vh-80px)]">
          {notifications.length === 0 ? (
            <div className="p-6 lg:p-8 text-center">
              <Bell className="w-10 lg:w-12 h-10 lg:h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-sm lg:text-base">No notifications yet</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`p-3 lg:p-4 transition-colors duration-200 ${
                    !notification.read ? 'bg-purple-50/50' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-2 lg:gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {notification.fromAdmin ? (
                        <div className="w-5 lg:w-6 h-5 lg:h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                          <Shield className="w-2.5 lg:w-3 h-2.5 lg:h-3 text-white" />
                        </div>
                      ) : (
                        getNotificationIcon(notification.type)
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className={`text-xs lg:text-sm font-medium truncate ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                              {notification.title}
                            </h4>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-purple-600 rounded-full flex-shrink-0"></div>
                            )}
                            {notification.fromAdmin && (
                              <Badge variant="secondary" className="text-xs flex-shrink-0">
                                Admin
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs lg:text-sm text-gray-600 mb-2 line-clamp-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-2 flex-wrap">
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Clock className="w-3 h-3" />
                              {formatTime(notification.timestamp)}
                            </div>
                            {notification.recipients && (
                              <Badge variant="outline" className="text-xs">
                                Bulk message
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-0.5 lg:gap-1 ml-1 lg:ml-2 flex-shrink-0">
                          {!notification.read && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                              className="h-5 w-5 lg:h-6 lg:w-6 p-0 text-gray-400 hover:text-purple-600"
                            >
                              <Check className="w-2.5 lg:w-3 h-2.5 lg:h-3" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteNotification(notification.id)}
                            className="h-5 w-5 lg:h-6 lg:w-6 p-0 text-gray-400 hover:text-red-600"
                          >
                            <Trash2 className="w-2.5 lg:w-3 h-2.5 lg:h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
