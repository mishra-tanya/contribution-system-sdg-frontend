import { useState } from 'react';
import { 
  X, 
  Send, 
  Users, 
  Mail, 
  FileText,
  Check,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNotifications } from '@/contexts/NotificationContext';
import { mockUsers, type User } from '@/data/mockData';

interface AdminBulkMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminBulkMessageModal({ isOpen, onClose }: AdminBulkMessageModalProps) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { sendBulkMessage } = useNotifications();

  if (!isOpen) return null;

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(mockUsers.map(user => user.id));
    }
    setSelectAll(!selectAll);
  };

  const handleSendMessage = async () => {
    if (!title.trim() || !message.trim() || selectedUsers.length === 0) {
      alert('Please fill in all fields and select at least one user');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    sendBulkMessage(message, title, selectedUsers);
    
    // Reset form
    setTitle('');
    setMessage('');
    setSelectedUsers([]);
    setSelectAll(false);
    setIsLoading(false);
    
    alert(`Message sent successfully to ${selectedUsers.length} users!`);
    onClose();
  };

  const getUserPostCount = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId);
    return user?.totalContributions || 0;
  };

  const getAvatarInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <Card className="w-full max-w-4xl max-h-[95vh] overflow-hidden bg-white shadow-2xl">
        {/* Header */}
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                <Send className="w-5 h-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl text-gray-900">Send Bulk Message</CardTitle>
                <p className="text-sm text-gray-600">Send notifications to multiple users</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6 overflow-y-auto max-h-[calc(95vh-120px)]">
          <div className="space-y-6">
            {/* Message Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message Title
                </label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter notification title..."
                  className="bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message Content
                </label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  rows={4}
                  className="bg-white resize-none"
                />
              </div>
            </div>

            {/* User Selection */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Select Recipients ({selectedUsers.length}/{mockUsers.length})
                </h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSelectAll}
                  className="flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  {selectAll ? 'Deselect All' : 'Select All'}
                </Button>
              </div>

              <div className="grid gap-3 max-h-96 overflow-y-auto pr-2">
                {mockUsers.map((user) => (
                  <div
                    key={user.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      selectedUsers.includes(user.id)
                        ? 'bg-purple-50 border-purple-200 shadow-sm'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                    onClick={() => handleSelectUser(user.id)}
                  >
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => handleSelectUser(user.id)}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    
                    <div className="flex items-center gap-3 flex-1">
                      {/* Avatar with first letter */}
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {getAvatarInitial(user.name)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-gray-900">{user.name}</h4>
                          <Badge variant={user.plan === 'pro' ? 'default' : 'secondary'} className="text-xs">
                            {user.plan.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Mail className="w-3 h-3" />
                            {user.email}
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            {getUserPostCount(user.id)} posts
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{user.university}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                {selectedUsers.length > 0 && (
                  <span>Ready to send to {selectedUsers.length} user{selectedUsers.length > 1 ? 's' : ''}</span>
                )}
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button
                  onClick={handleSendMessage}
                  disabled={isLoading || !title.trim() || !message.trim() || selectedUsers.length === 0}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  ) : (
                    <Send className="w-4 h-4 mr-2" />
                  )}
                  {isLoading ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
