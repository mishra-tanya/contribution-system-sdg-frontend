import { useState } from 'react';
import ContentModal from '@/components/ContentModal';
import { 
  Search, 
  Filter, 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  MoreHorizontal,
  Eye,
  TrendingUp,
  Calendar,
  Star,
  User,
  FileText,
  Image as ImageIcon,
  Download,
  Send,
  Smile,
  ThumbsUp,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';

const contentTypes = ['All', 'Essays', 'Posters', 'Paintings', 'Infographics'];

const sdgCategories = [
  { id: 'all', name: 'All SDGs', color: '#333' },
  { id: '1', name: 'No Poverty', color: '#E5243B' },
  { id: '2', name: 'Zero Hunger', color: '#DDA63A' },
  { id: '3', name: 'Good Health', color: '#4C9F38' },
  { id: '4', name: 'Quality Education', color: '#C5192D' },
  { id: '5', name: 'Gender Equality', color: '#FF3A21' },
  { id: '6', name: 'Clean Water', color: '#26BDE2' },
  { id: '7', name: 'Clean Energy', color: '#FCC30B' },
  { id: '8', name: 'Decent Work', color: '#A21942' },
  { id: '9', name: 'Innovation', color: '#FD6925' },
  { id: '10', name: 'Reduced Inequalities', color: '#DD1367' },
  { id: '11', name: 'Sustainable Cities', color: '#FD9D24' },
  { id: '12', name: 'Responsible Consumption', color: '#BF8B2E' },
  { id: '13', name: 'Climate Action', color: '#3F7E44' },
  { id: '14', name: 'Life Below Water', color: '#0A97D9' },
  { id: '15', name: 'Life on Land', color: '#56C02B' },
  { id: '16', name: 'Peace & Justice', color: '#00689D' },
  { id: '17', name: 'Partnerships', color: '#19486A' }
];

const mockPosts = [
  {
    id: 1,
    title: "Climate Change Impact on Coastal Communities",
    author: {
      name: "Sarah Mitchell",
      university: "Stanford University",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b169?w=150&h=150&fit=crop&crop=face",
      verified: true
    },
    type: "Essay",
    contentType: "pdf",
    sdg: { number: 13, title: "Climate Action", color: "#3F7E44" },
    timestamp: "2 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=600&h=400&fit=crop",
    description: "A comprehensive analysis of how climate change affects coastal communities worldwide and potential adaptation strategies.",
    content: {
      type: 'pdf' as const,
      thumbnail: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=600&h=400&fit=crop",
      pages: 24,
      size: "2.4 MB"
    },
    engagement: {
      views: 1250,
      likes: 89,
      comments: 18,
      shares: 24
    },
    isLiked: false,
    isBookmarked: false,
    featured: true
  },
  {
    id: 2,
    title: "Renewable Energy Solutions Infographic",
    author: {
      name: "Alex Chen",
      university: "MIT",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      verified: true
    },
    type: "Infographic",
    contentType: "image",
    sdg: { number: 7, title: "Clean Energy", color: "#FCC30B" },
    timestamp: "4 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop",
    description: "Visual guide to renewable energy technologies and their implementation across different regions.",
    content: {
      type: 'image' as const,
      thumbnail: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop",
      dimensions: "1920x1080",
      size: "1.2 MB"
    },
    engagement: {
      views: 892,
      likes: 67,
      comments: 12,
      shares: 31
    },
    isLiked: false,
    isBookmarked: false,
    featured: false
  },
  {
    id: 3,
    title: "Education Equality Research Paper",
    author: {
      name: "Maya Rodriguez",
      university: "Universidad de Barcelona",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      verified: false
    },
    type: "Essay",
    contentType: "pdf",
    sdg: { number: 4, title: "Quality Education", color: "#C5192D" },
    timestamp: "6 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=400&fit=crop",
    description: "Research on educational disparities and innovative solutions to ensure quality education for all.",
    content: {
      type: 'pdf' as const,
      thumbnail: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=400&fit=crop",
      pages: 18,
      size: "1.8 MB"
    },
    engagement: {
      views: 1456,
      likes: 123,
      comments: 23,
      shares: 45
    },
    isLiked: true,
    isBookmarked: true,
    featured: true
  },
  {
    id: 4,
    title: "Ocean Conservation Awareness Poster",
    author: {
      name: "Emma Johnson",
      university: "University of Toronto",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      verified: false
    },
    type: "Poster",
    contentType: "image",
    sdg: { number: 14, title: "Life Below Water", color: "#0A97D9" },
    timestamp: "1 day ago",
    thumbnail: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600&h=400&fit=crop",
    description: "Powerful visual message about marine conservation and the importance of protecting our oceans.",
    content: {
      type: 'image' as const,
      thumbnail: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600&h=400&fit=crop",
      dimensions: "1080x1350",
      size: "856 KB"
    },
    engagement: {
      views: 743,
      likes: 54,
      comments: 12,
      shares: 18
    },
    isLiked: false,
    isBookmarked: false,
    featured: false
  },
  {
    id: 5,
    title: "Gender Equality in STEM Fields",
    author: {
      name: "Jordan Taylor",
      university: "Harvard University",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      verified: true
    },
    type: "Infographic",
    contentType: "image",
    sdg: { number: 5, title: "Gender Equality", color: "#FF3A21" },
    timestamp: "2 days ago",
    thumbnail: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop",
    description: "Data visualization showing progress and challenges in achieving gender equality in STEM fields.",
    content: {
      type: 'image' as const,
      thumbnail: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop",
      dimensions: "1200x800",
      size: "945 KB"
    },
    engagement: {
      views: 987,
      likes: 76,
      comments: 15,
      shares: 22
    },
    isLiked: true,
    isBookmarked: false,
    featured: false
  }
];

const mockComments = [
  {
    id: 'c1',
    author: {
      name: 'Dr. Michael Brown',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    },
    content: 'Excellent research! This aligns perfectly with our recent findings.',
    timestamp: '1h ago',
    likes: 5
  },
  {
    id: 'c2',
    author: {
      name: 'Lisa Wang',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b169?w=100&h=100&fit=crop&crop=face'
    },
    content: 'Great work! Would love to collaborate on this topic.',
    timestamp: '30m ago',
    likes: 3
  }
];

// Sidebar Component for reuse
function SidebarContent({ 
  searchTerm, setSearchTerm, sortBy, setSortBy, selectedType, setSelectedType, 
  selectedSDG, setSelectedSDG, contentTypes, sdgCategories, mockPosts 
}: any) {
  return (
    <>
      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-gray-200"
          />
        </div>
      </div>

      {/* Sort Options */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Sort By
        </h3>
        <div className="space-y-2">
          {[
            { value: 'newest', label: 'Latest' },
            { value: 'popular', label: 'Most Viewed' },
            { value: 'liked', label: 'Most Liked' }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setSortBy(option.value)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                sortBy === option.value 
                  ? 'bg-blue-50 text-blue-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Type Filter */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Content Type
        </h3>
        <div className="space-y-2">
          {contentTypes.map((type: string) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedType === type 
                  ? 'bg-purple-50 text-purple-700 font-medium' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* SDG Filter */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">SDG Categories</h3>
        <div className="space-y-1 max-h-64 overflow-y-auto">
          {sdgCategories.map((sdg: any) => (
            <button
              key={sdg.id}
              onClick={() => setSelectedSDG(sdg.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-2 ${
                selectedSDG === sdg.id 
                  ? 'bg-gray-100 font-medium' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <div 
                className="w-3 h-3 rounded-full flex-shrink-0" 
                style={{ backgroundColor: sdg.color }}
              ></div>
              <span className="truncate">{sdg.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Platform Stats</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Total Posts</span>
            <span className="font-medium">{mockPosts.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Featured</span>
            <span className="font-medium">{mockPosts.filter((p: any) => p.featured).length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Total Views</span>
            <span className="font-medium">{mockPosts.reduce((sum: number, p: any) => sum + p.engagement.views, 0).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedSDG, setSelectedSDG] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedPost, setSelectedPost] = useState<typeof mockPosts[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posts, setPosts] = useState(mockPosts);
  const [showComments, setShowComments] = useState<{ [key: number]: boolean }>({});
  const [newComment, setNewComment] = useState<{ [key: number]: string }>({});
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || post.type === selectedType;
    const matchesSDG = selectedSDG === 'all' || post.sdg.number.toString() === selectedSDG;
    
    return matchesSearch && matchesType && matchesSDG;
  });

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    if (sortBy === 'popular') return b.engagement.views - a.engagement.views;
    if (sortBy === 'liked') return b.engagement.likes - a.engagement.likes;
    return 0;
  });

  const handlePostClick = (post: typeof mockPosts[0]) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handleLike = (postId: number) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked,
            engagement: {
              ...post.engagement,
              likes: post.isLiked ? post.engagement.likes - 1 : post.engagement.likes + 1
            }
          }
        : post
    ));
  };

  const handleBookmark = (postId: number) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, isBookmarked: !post.isBookmarked }
        : post
    ));
  };

  const handleComment = (postId: number) => {
    const comment = newComment[postId];
    if (comment?.trim()) {
      // In a real app, this would send to backend
      console.log('New comment:', comment);
      setNewComment(prev => ({ ...prev, [postId]: '' }));
    }
  };

  const toggleComments = (postId: number) => {
    setShowComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 sticky top-16 z-40">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 w-full justify-center"
        >
          <Filter className="w-4 h-4" />
          Filters & Sort
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Main Content */}
        <div className="flex-1 lg:max-w-2xl lg:mx-auto overflow-hidden">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Explore SDG Contributions</h1>
            <p className="text-gray-600 mt-1 text-sm lg:text-base">Discover inspiring work from students worldwide</p>
          </div>

          {/* Posts Feed */}
          <div className="space-y-4 lg:space-y-6 p-4 lg:py-6 lg:px-0">
            {sortedPosts.map((post) => (
              <Card key={post.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                {/* Post Header */}
                <div className="p-3 lg:p-4 border-b border-gray-100">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <img 
                        src={post.author.avatar} 
                        alt={post.author.name}
                        className="w-8 lg:w-10 h-8 lg:h-10 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900 text-sm lg:text-base truncate">{post.author.name}</h3>
                          {post.author.verified && (
                            <div className="w-3 lg:w-4 h-3 lg:h-4 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                              <Star className="w-2 lg:w-2.5 h-2 lg:h-2.5 text-white fill-current" />
                            </div>
                          )}
                        </div>
                        <p className="text-xs lg:text-sm text-gray-500 truncate">{post.author.university}</p>
                        <p className="text-xs text-gray-400">{post.timestamp}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 lg:gap-2 flex-shrink-0">
                      <Badge 
                        style={{ backgroundColor: post.sdg.color }} 
                        className="text-white border-0 text-xs px-1.5 lg:px-2"
                      >
                        SDG {post.sdg.number}
                      </Badge>
                      {post.featured && (
                        <div className="w-4 lg:w-5 h-4 lg:h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                          <Star className="w-2.5 lg:w-3 h-2.5 lg:h-3 text-white fill-current" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-3 lg:p-4">
                  <h2 className="text-base lg:text-lg font-semibold text-gray-900 mb-2 leading-tight">{post.title}</h2>
                  <p className="text-gray-700 mb-3 lg:mb-4 leading-relaxed text-sm lg:text-base">{post.description}</p>
                  
                  {/* Content Preview */}
                  <div 
                    className="relative bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => handlePostClick(post)}
                  >
                    <img 
                      src={post.thumbnail} 
                      alt={post.title}
                      className="w-full h-48 lg:h-64 object-cover"
                    />
                    
                    {/* Content Type Overlay */}
                    <div className="absolute top-2 lg:top-4 left-2 lg:left-4">
                      <Badge variant="secondary" className="bg-white/90 text-gray-700 flex items-center gap-1 text-xs">
                        {post.contentType === 'pdf' ? (
                          <FileText className="w-3 h-3" />
                        ) : (
                          <ImageIcon className="w-3 h-3" />
                        )}
                        {post.type}
                      </Badge>
                    </div>

                    {/* File Info */}
                    <div className="absolute bottom-2 lg:bottom-4 left-2 lg:left-4 bg-black/70 text-white px-2 lg:px-3 py-1 lg:py-2 rounded-lg text-xs lg:text-sm">
                      {post.content.type === 'pdf' 
                        ? `${post.content.pages} pages • ${post.content.size}`
                        : `${post.content.dimensions} • ${post.content.size}`
                      }
                    </div>

                    {/* View Button */}
                    <div className="absolute bottom-2 lg:bottom-4 right-2 lg:right-4">
                      <Button size="sm" className="bg-white/90 text-gray-900 hover:bg-white text-xs lg:text-sm px-2 lg:px-3">
                        <Eye className="w-3 lg:w-4 h-3 lg:h-4 mr-1 lg:mr-2" />
                        View
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Engagement Stats */}
                <div className="px-3 lg:px-4 py-2 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs lg:text-sm text-gray-500">
                    <div className="flex items-center gap-2 lg:gap-4">
                      <span>{post.engagement.likes} likes</span>
                      <span>{post.engagement.comments} comments</span>
                      <span className="hidden sm:inline">{post.engagement.shares} shares</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-3 lg:w-4 h-3 lg:h-4" />
                      <span>{post.engagement.views.toLocaleString()} views</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-3 lg:px-4 py-2 lg:py-3 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0 lg:gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`flex items-center gap-1 lg:gap-2 text-xs lg:text-sm px-2 lg:px-3 ${post.isLiked ? 'text-red-500' : 'text-gray-600'}`}
                        onClick={() => handleLike(post.id)}
                      >
                        <ThumbsUp className={`w-3 lg:w-4 h-3 lg:h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                        <span className="hidden sm:inline">Like</span>
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex items-center gap-1 lg:gap-2 text-gray-600 text-xs lg:text-sm px-2 lg:px-3"
                        onClick={() => toggleComments(post.id)}
                      >
                        <MessageCircle className="w-3 lg:w-4 h-3 lg:h-4" />
                        <span className="hidden sm:inline">Comment</span>
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex items-center gap-1 lg:gap-2 text-gray-600 text-xs lg:text-sm px-2 lg:px-3"
                      >
                        <Share2 className="w-3 lg:w-4 h-3 lg:h-4" />
                        <span className="hidden sm:inline">Share</span>
                      </Button>
                    </div>
                    
                    <div className="flex items-center gap-0 lg:gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className={`px-2 lg:px-3 ${post.isBookmarked ? 'text-purple-600' : 'text-gray-600'}`}
                        onClick={() => handleBookmark(post.id)}
                      >
                        <Bookmark className={`w-3 lg:w-4 h-3 lg:h-4 ${post.isBookmarked ? 'fill-current' : ''}`} />
                      </Button>
                      
                      <Button variant="ghost" size="sm" className="text-gray-600 px-2 lg:px-3">
                        <Download className="w-3 lg:w-4 h-3 lg:h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Comments Section */}
                {showComments[post.id] && (
                  <div className="px-3 lg:px-4 py-3 border-t border-gray-100 bg-gray-50">
                    {/* Add Comment */}
                    <div className="flex gap-2 lg:gap-3 mb-4">
                      <img 
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" 
                        alt="Your avatar"
                        className="w-6 lg:w-8 h-6 lg:h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <Textarea
                          placeholder="Write a comment..."
                          value={newComment[post.id] || ''}
                          onChange={(e) => setNewComment(prev => ({ ...prev, [post.id]: e.target.value }))}
                          rows={2}
                          className="resize-none border-gray-200 text-sm"
                        />
                        <div className="flex justify-end mt-2">
                          <Button 
                            size="sm" 
                            onClick={() => handleComment(post.id)}
                            disabled={!newComment[post.id]?.trim()}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3"
                          >
                            <Send className="w-3 h-3 mr-1" />
                            Post
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {mockComments.map((comment) => (
                        <div key={comment.id} className="flex gap-2 lg:gap-3">
                          <img 
                            src={comment.author.avatar} 
                            alt={comment.author.name}
                            className="w-6 lg:w-8 h-6 lg:h-8 rounded-full object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="bg-white rounded-lg px-3 py-2">
                              <div className="font-medium text-xs lg:text-sm text-gray-900">
                                {comment.author.name}
                              </div>
                              <p className="text-gray-700 text-xs lg:text-sm">{comment.content}</p>
                            </div>
                            <div className="flex items-center gap-3 lg:gap-4 mt-1 text-xs text-gray-500">
                              <span>{comment.timestamp}</span>
                              <button className="hover:text-blue-600 flex items-center gap-1">
                                <ThumbsUp className="w-3 h-3" />
                                {comment.likes}
                              </button>
                              <button className="hover:text-blue-600">Reply</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-80 bg-white border-l border-gray-200 p-6 sticky top-0 h-screen overflow-y-auto">
          <SidebarContent 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            sortBy={sortBy}
            setSortBy={setSortBy}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedSDG={selectedSDG}
            setSelectedSDG={setSelectedSDG}
            contentTypes={contentTypes}
            sdgCategories={sdgCategories}
            mockPosts={mockPosts}
          />
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showMobileFilters && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50">
          <div className="absolute inset-x-0 top-0 bg-white max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
              <h2 className="text-lg font-semibold text-gray-900">Filters & Sort</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileFilters(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-4">
              <SidebarContent 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                sortBy={sortBy}
                setSortBy={setSortBy}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                selectedSDG={selectedSDG}
                setSelectedSDG={setSelectedSDG}
                contentTypes={contentTypes}
                sdgCategories={sdgCategories}
                mockPosts={mockPosts}
              />
            </div>
            <div className="p-4 border-t border-gray-200 sticky bottom-0 bg-white">
              <Button 
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Content Modal */}
      {selectedPost && (
        <ContentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          contribution={selectedPost}
        />
      )}
    </div>
  );
}
