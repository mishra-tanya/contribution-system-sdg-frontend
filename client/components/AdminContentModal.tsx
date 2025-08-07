import { useState } from 'react';
import { 
  X, 
  Check, 
  XIcon, 
  Eye, 
  Calendar, 
  User, 
  Star,
  FileText,
  Image as ImageIcon,
  Download,
  Flag,
  AlertCircle,
  MessageSquare,
  Clock,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import type { Submission } from '@/data/mockData';

interface AdminContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  submission: Submission;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
}

const rejectionReasons = [
  'Content quality does not meet publication standards',
  'Image/document resolution is too low',
  'Content is not relevant to the selected SDG',
  'Contains inappropriate or offensive material',
  'Plagiarism or copyright concerns',
  'Missing required information or context',
  'Does not align with platform guidelines',
  'Technical issues with file format'
];

export default function AdminContentModal({ 
  isOpen, 
  onClose, 
  submission, 
  onApprove, 
  onReject 
}: AdminContentModalProps) {
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [customReason, setCustomReason] = useState('');
  const [selectedReason, setSelectedReason] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleApprove = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    onApprove(submission.id);
    setIsProcessing(false);
    onClose();
  };

  const handleReject = async () => {
    if (!selectedReason && !customReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }
    
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    const reason = customReason.trim() || selectedReason;
    onReject(submission.id, reason);
    setIsProcessing(false);
    setShowRejectForm(false);
    setSelectedReason('');
    setCustomReason('');
    onClose();
  };

  const getStatusColor = () => {
    switch (submission.status) {
      case 'approved':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-orange-50 text-orange-700 border-orange-200';
    }
  };

  const getStatusIcon = () => {
    switch (submission.status) {
      case 'approved':
        return <Check className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XIcon className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-orange-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Content Review</h2>
              <p className="text-gray-600">Detailed submission review and moderation</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className={`border ${getStatusColor()}`}>
              <div className="flex items-center gap-1">
                {getStatusIcon()}
                {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
              </div>
            </Badge>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row max-h-[calc(95vh-120px)] overflow-hidden">
          {/* Content Preview */}
          <div className="lg:w-1/2 bg-gray-50 flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{submission.title}</h3>
              <div className="flex items-center gap-2 mb-3">
                <Badge 
                  style={{ backgroundColor: submission.sdg.color }} 
                  className="text-white border-0"
                >
                  SDG {submission.sdg.number}
                </Badge>
                <Badge variant="outline">
                  {submission.type}
                </Badge>
              </div>
              <p className="text-gray-700 leading-relaxed">{submission.description}</p>
            </div>
            
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="relative max-w-full max-h-full">
                <img 
                  src={submission.content.thumbnail} 
                  alt={submission.title}
                  className="max-w-full max-h-96 object-contain rounded-xl shadow-lg"
                />
                
                {/* File Info Overlay */}
                <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
                  {submission.content.pages ? `${submission.content.pages} pages` : submission.content.dimensions} • {submission.content.size}
                </div>

                {/* Download Button */}
                <div className="absolute bottom-4 right-4">
                  <Button size="sm" className="bg-white/90 text-gray-900 hover:bg-white">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Details Panel */}
          <div className="lg:w-1/2 flex flex-col overflow-hidden">
            <div className="p-6 flex-1 overflow-y-auto max-h-full">
              {/* Author Information */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Author Information
                  </h4>
                  <div className="flex items-center gap-3">
                    <img 
                      src={submission.author.avatar} 
                      alt={submission.author.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900">{submission.author.name}</span>
                        <Star className="w-4 h-4 text-blue-500 fill-current" />
                      </div>
                      <p className="text-sm text-gray-600">{submission.author.university}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Mail className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">{submission.author.email}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Submission Details */}
              <Card className="mb-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Submission Details
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Submitted:</span>
                      <span className="font-medium">{new Date(submission.submittedAt).toLocaleString()}</span>
                    </div>
                    
                    {submission.reviewedAt && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Reviewed:</span>
                        <span className="font-medium">{new Date(submission.reviewedAt).toLocaleString()}</span>
                      </div>
                    )}
                    
                    {submission.reviewedBy && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Reviewed By:</span>
                        <span className="font-medium">{submission.reviewedBy}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">File Type:</span>
                      <span className="font-medium">{submission.content.type.toUpperCase()}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">File Size:</span>
                      <span className="font-medium">{submission.content.size}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Engagement Stats (if approved) */}
              {submission.status === 'approved' && (
                <Card className="mb-6">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Engagement Statistics
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{submission.engagement.views}</div>
                        <div className="text-gray-600">Views</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{submission.engagement.likes}</div>
                        <div className="text-gray-600">Likes</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{submission.engagement.comments}</div>
                        <div className="text-gray-600">Comments</div>
                      </div>
                      <div className="text-center p-3 bg-orange-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">{submission.engagement.shares}</div>
                        <div className="text-gray-600">Shares</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Rejection Reason (if rejected) */}
              {submission.status === 'rejected' && submission.rejectionReason && (
                <Card className="mb-6">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      Rejection Reason
                    </h4>
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                      {submission.rejectionReason}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Rejection Form */}
              {showRejectForm && (
                <Card className="mb-6">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Rejection Reason
                    </h4>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Select a reason or provide custom feedback:
                        </label>
                        <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                          {rejectionReasons.map((reason, index) => (
                            <label key={index} className="flex items-start gap-2 text-sm">
                              <input
                                type="radio"
                                name="rejectionReason"
                                value={reason}
                                checked={selectedReason === reason}
                                onChange={(e) => {
                                  setSelectedReason(e.target.value);
                                  setCustomReason('');
                                }}
                                className="mt-1"
                              />
                              <span className="text-gray-700">{reason}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Or provide custom reason:
                        </label>
                        <Textarea
                          value={customReason}
                          onChange={(e) => {
                            setCustomReason(e.target.value);
                            setSelectedReason('');
                          }}
                          placeholder="Enter a detailed rejection reason..."
                          rows={3}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Action Buttons */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              {submission.status === 'pending' && (
                <div className="space-y-4">
                  {!showRejectForm ? (
                    <div className="flex gap-3">
                      <Button 
                        onClick={handleApprove}
                        disabled={isProcessing}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                      >
                        {isProcessing ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        ) : (
                          <Check className="w-4 h-4 mr-2" />
                        )}
                        Approve Content
                      </Button>
                      
                      <Button 
                        onClick={() => setShowRejectForm(true)}
                        variant="destructive"
                        className="flex-1"
                      >
                        <XIcon className="w-4 h-4 mr-2" />
                        Reject Content
                      </Button>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <Button 
                        onClick={() => setShowRejectForm(false)}
                        variant="outline"
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                      
                      <Button 
                        onClick={handleReject}
                        disabled={isProcessing || (!selectedReason && !customReason.trim())}
                        variant="destructive"
                        className="flex-1"
                      >
                        {isProcessing ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        ) : (
                          <XIcon className="w-4 h-4 mr-2" />
                        )}
                        Confirm Rejection
                      </Button>
                    </div>
                  )}
                </div>
              )}
              
              {submission.status !== 'pending' && (
                <div className="text-center">
                  <Button variant="outline" onClick={onClose}>
                    Close Review
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
