import { useState } from 'react';
import { 
  MoreVertical, 
  Send, 
  Eye, 
  Edit, 
  Trash2, 
  Flag, 
  Download, 
  CheckCircle,
  XCircle,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdminActionsDropdownProps {
  onViewDetails?: () => void;
  onSendMessage?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onFlag?: () => void;
  onDownload?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  onSettings?: () => void;
  isSubmission?: boolean;
  status?: string;
}

export default function AdminActionsDropdown({
  onViewDetails,
  onSendMessage,
  onEdit,
  onDelete,
  onFlag,
  onDownload,
  onApprove,
  onReject,
  onSettings,
  isSubmission = false,
  status = 'pending'
}: AdminActionsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleAction = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        className="p-2 h-8 w-8 rounded-full hover:bg-gray-100 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MoreVertical className="w-4 h-4" />
      </Button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
          {onViewDetails && (
            <button
              onClick={() => handleAction(onViewDetails)}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Eye className="w-4 h-4" />
              View Details
            </button>
          )}

          {onSendMessage && (
            <button
              onClick={() => handleAction(onSendMessage)}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          )}

          {isSubmission && status === 'pending' && (
            <>
              {onApprove && (
                <button
                  onClick={() => handleAction(onApprove)}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-green-700 hover:bg-green-50 transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  Quick Approve
                </button>
              )}

              {onReject && (
                <button
                  onClick={() => handleAction(onReject)}
                  className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors"
                >
                  <XCircle className="w-4 h-4" />
                  Quick Reject
                </button>
              )}
            </>
          )}

          {onDownload && (
            <button
              onClick={() => handleAction(onDownload)}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          )}

          {onEdit && (
            <button
              onClick={() => handleAction(onEdit)}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit
            </button>
          )}

          {onSettings && (
            <button
              onClick={() => handleAction(onSettings)}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          )}

          <div className="border-t border-gray-100 my-1"></div>

          {onFlag && (
            <button
              onClick={() => handleAction(onFlag)}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-orange-700 hover:bg-orange-50 transition-colors"
            >
              <Flag className="w-4 h-4" />
              Flag Content
            </button>
          )}

          {onDelete && (
            <button
              onClick={() => handleAction(onDelete)}
              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-700 hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          )}
        </div>
      )}

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
