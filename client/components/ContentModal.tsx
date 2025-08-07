import { 
  X, 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  Download, 
  Eye, 
  Calendar, 
  User, 
  Star,
  FileText,
  Image as ImageIcon,
  ThumbsUp,
  MoreVertical,
  Flag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

interface ContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  contribution: {
    id: number;
    author: {
      name: string;
      university: string;
      avatar: string;
      verified: boolean;
    };
    type: string;
    title: string;
    description: string;
    sdg: { number: number; title: string; color: string };
    timestamp: string;
    thumbnail: string;
    content?: {
      type: 'pdf' | 'image' | 'document';
      thumbnail: string;
      pages?: number;
      size: string;
      dimensions?: string;
    };
    engagement: {
      likes: number;
      comments: number;
      shares: number;
      views: number;
    };
    featured: boolean;
  };
}

interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  likes: number;
}

const mockComments: Comment[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Emily Watson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b169?w=100&h=100&fit=crop&crop=face'
    },
    content: 'This is an excellent analysis of climate adaptation strategies. The comprehensive approach to examining different coastal communities provides valuable insights for policy makers.',
    timestamp: '2 hours ago',
    likes: 12
  },
  {
    id: '2',
    author: {
      name: 'Michael Chang',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    content: 'Great work! Have you considered the economic implications of these adaptation strategies? It would be interesting to see a cost-benefit analysis.',
    timestamp: '4 hours ago',
    likes: 8
  },
  {
    id: '3',
    author: {
      name: 'Prof. Lisa Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    content: 'I\'m sharing this with my environmental policy class. This research aligns perfectly with our current curriculum on sustainable development.',
    timestamp: '6 hours ago',
    likes: 15
  }
];

export default function ContentModal({ isOpen, onClose, contribution }: ContentModalProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [showComments, setShowComments] = useState(false);

  if (!isOpen) return null;

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      // Implementation would add comment
      setNewComment('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <img 
              src={contribution.author.avatar} 
              alt={contribution.author.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{contribution.author.name}</h3>
                {contribution.author.verified && (
                  <Star className="w-4 h-4 text-blue-500 fill-current" />
                )}
              </div>
              <p className="text-sm text-gray-600">{contribution.author.university}</p>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                <Calendar className="w-3 h-3" />
                {contribution.timestamp}
                <span className="mx-1">•</span>
                <Badge 
                  style={{ backgroundColor: contribution.sdg.color }} 
                  className="text-white text-xs border-0"
                >
                  SDG {contribution.sdg.number}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row max-h-[calc(90vh-120px)] overflow-hidden">
          {/* Media Section */}
          <div className="lg:w-1/2 bg-gray-50 flex items-center justify-center relative overflow-hidden">
            <img
              src={contribution.thumbnail || contribution.content?.thumbnail}
              alt={contribution.title}
              className="max-w-full max-h-full object-contain"
            />
            
            {/* Content Type Overlay */}
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-white/90 text-gray-700 flex items-center gap-1">
                {contribution.type === 'Essay' || contribution.content?.type === 'pdf' ? (
                  <FileText className="w-3 h-3" />
                ) : (
                  <ImageIcon className="w-3 h-3" />
                )}
                {contribution.type}
              </Badge>
            </div>

            {/* Featured Badge */}
            {contribution.featured && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              </div>
            )}

            {/* File Info */}
            <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm">
              {contribution.content?.pages ? `${contribution.content.pages} pages` : contribution.content?.dimensions || 'Image'} • {contribution.content?.size || 'Unknown size'}
            </div>

            {/* Download Button */}
            <div className="absolute bottom-4 right-4">
              <Button size="sm" className="bg-white/90 text-gray-900 hover:bg-white">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          {/* Details Section */}
          <div className="lg:w-1/2 flex flex-col overflow-hidden">
            <div className="p-6 flex-1 overflow-y-auto max-h-full">
              {/* Title and Description */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-3">{contribution.title}</h1>
                <p className="text-gray-700 leading-relaxed">{contribution.description}</p>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {contribution.engagement.views.toLocaleString()} views
                </div>
                <div className="flex items-center gap-1">
                  <ThumbsUp className="w-4 h-4" />
                  {contribution.engagement.likes} likes
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  {contribution.engagement.comments} comments
                </div>
                <div className="flex items-center gap-1">
                  <Share2 className="w-4 h-4" />
                  {contribution.engagement.shares} shares
                </div>
              </div>

              {/* Comments Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Comments</h3>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowComments(!showComments)}
                  >
                    {showComments ? 'Hide' : 'Show'} Comments
                  </Button>
                </div>

                {showComments && (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {/* Add Comment */}
                    <div className="flex gap-3">
                      <img 
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" 
                        alt="Your avatar"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <Textarea
                          placeholder="Write a comment..."
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          rows={2}
                          className="resize-none"
                        />
                        <div className="flex justify-end mt-2">
                          <Button 
                            size="sm" 
                            onClick={handleSubmitComment}
                            disabled={!newComment.trim()}
                            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                          >
                            Comment
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                      {mockComments.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <img 
                            src={comment.author.avatar} 
                            alt={comment.author.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="bg-gray-50 rounded-lg p-3">
                              <div className="font-medium text-sm text-gray-900 mb-1">
                                {comment.author.name}
                              </div>
                              <p className="text-gray-700 text-sm">{comment.content}</p>
                            </div>
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span>{comment.timestamp}</span>
                              <button className="hover:text-purple-600 flex items-center gap-1">
                                <ThumbsUp className="w-3 h-3" />
                                {comment.likes}
                              </button>
                              <button className="hover:text-purple-600">Reply</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <Button 
                    variant={isLiked ? "default" : "outline"} 
                    size="sm" 
                    className={`${isLiked ? 'bg-red-500 hover:bg-red-600 text-white' : ''}`}
                    onClick={() => setIsLiked(!isLiked)}
                  >
                    <Heart className={`w-4 h-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
                    {isLiked ? 'Liked' : 'Like'}
                  </Button>
                  
                  <Button variant="outline" size="sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Comment
                  </Button>
                  
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant={isBookmarked ? "default" : "outline"} 
                    size="sm"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </Button>
                  
                  <Button variant="outline" size="sm">
                    <Flag className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="text-xs text-gray-500 text-center">
                This content is licensed under Creative Commons and can be used for educational purposes.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
