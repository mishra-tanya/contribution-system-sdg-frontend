import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { 
  User, 
  Settings, 
  Upload, 
  Heart, 
  MessageCircle, 
  Eye, 
  TrendingUp,
  Crown,
  Star,
  Calendar,
  Award,
  FileText,
  Image,
  ThumbsUp,
  Share2,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Sparkles,
  Globe,
  BarChart3,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

// Mock user activity data
const mockUserPosts = [
  {
    id: '1',
    title: 'Climate Change Adaptation Strategies for Coastal Communities',
    type: 'Essay',
    sdg: { number: 13, title: 'Climate Action', color: '#3F7E44' },
    status: 'approved',
    submittedAt: '2024-01-18T14:20:00Z',
    approvedAt: '2024-01-19T09:30:00Z',
    thumbnail: 'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=300&h=200&fit=crop',
    engagement: { views: 1250, likes: 127, comments: 18, shares: 24 }
  },
  {
    id: '2',
    title: 'Sustainable Urban Planning: A Vision for 2030',
    type: 'Infographic',
    sdg: { number: 11, title: 'Sustainable Cities', color: '#FD9D24' },
    status: 'pending',
    submittedAt: '2024-01-20T10:30:00Z',
    thumbnail: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop',
    engagement: { views: 0, likes: 0, comments: 0, shares: 0 }
  },
  {
    id: '3',
    title: 'Ocean Conservation Awareness Campaign',
    type: 'Poster',
    sdg: { number: 14, title: 'Life Below Water', color: '#0A97D9' },
    status: 'rejected',
    submittedAt: '2024-01-15T16:45:00Z',
    rejectedAt: '2024-01-16T11:20:00Z',
    rejectionReason: 'Image quality needs improvement for publication standards',
    thumbnail: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=300&h=200&fit=crop',
    engagement: { views: 0, likes: 0, comments: 0, shares: 0 }
  }
];

const mockUserActivity = {
  totalLikes: 245,
  totalComments: 67,
  totalShares: 89,
  totalViews: 3420,
  recentLikes: [
    { id: '1', postTitle: 'Renewable Energy Solutions in Rural Areas', author: 'Alex Chen', timestamp: '2 hours ago' },
    { id: '2', postTitle: 'Gender Equality in STEM Education', author: 'Maria Rodriguez', timestamp: '5 hours ago' },
    { id: '3', postTitle: 'Water Conservation Techniques', author: 'James Wilson', timestamp: '1 day ago' }
  ],
  recentComments: [
    { id: '1', postTitle: 'Climate Change Mitigation Strategies', comment: 'Great insights on carbon reduction!', timestamp: '3 hours ago' },
    { id: '2', postTitle: 'Sustainable Agriculture Practices', comment: 'This aligns with my research on food security.', timestamp: '6 hours ago' }
  ]
};

function UpgradePrompt() {
  return (
    <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
      <CardContent className="p-8 text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Crown className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Upgrade to Pro</h3>
        <p className="text-gray-600 mb-6">
          Unlock full access to upload content, engage with the community, and track your impact.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="text-left p-4 bg-white rounded-xl border border-purple-100">
            <h4 className="font-semibold text-gray-900 mb-2">Pro Features</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Upload unlimited content
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Comment and like posts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Priority review process
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Advanced analytics
              </li>
            </ul>
          </div>
          
          <div className="text-left p-4 bg-white rounded-xl border border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-2">Current (Free)</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Browse all content
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Filter by SDG categories
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                Upload content
              </li>
              <li className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" />
                Comment on posts
              </li>
            </ul>
          </div>
        </div>
        
        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl text-lg font-semibold">
          Upgrade for $9.99/month
        </Button>
      </CardContent>
    </Card>
  );
}

function PostCard({ post }: { post: typeof mockUserPosts[0] }) {
  const getStatusIcon = () => {
    switch (post.status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-orange-500" />;
    }
  };

  const getStatusColor = () => {
    switch (post.status) {
      case 'approved':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-orange-50 text-orange-700 border-orange-200';
    }
  };

  return (
    <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex gap-4">
          <img 
            src={post.thumbnail} 
            alt={post.title}
            className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
          />
          
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-bold text-gray-900 line-clamp-2">{post.title}</h3>
              {getStatusIcon()}
            </div>
            
            <div className="flex items-center gap-2 mb-3">
              <Badge 
                style={{ backgroundColor: post.sdg.color }} 
                className="text-white text-xs border-0"
              >
                SDG {post.sdg.number}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {post.type}
              </Badge>
              <Badge className={`text-xs border ${getStatusColor()}`}>
                {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
              </Badge>
            </div>
            
            <div className="text-sm text-gray-600 mb-3">
              Submitted: {new Date(post.submittedAt).toLocaleDateString()}
              {post.approvedAt && (
                <span className="ml-2">
                  • Approved: {new Date(post.approvedAt).toLocaleDateString()}
                </span>
              )}
            </div>
            
            {post.status === 'rejected' && post.rejectionReason && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 mb-3">
                <strong>Rejection Reason:</strong> {post.rejectionReason}
              </div>
            )}
            
            {post.status === 'approved' && (
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {post.engagement.views}
                </div>
                <div className="flex items-center gap-1">
                  <ThumbsUp className="w-4 h-4" />
                  {post.engagement.likes}
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  {post.engagement.comments}
                </div>
                <div className="flex items-center gap-1">
                  <Share2 className="w-4 h-4" />
                  {post.engagement.shares}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/signin');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const isPro = user.plan === 'pro';

  const stats = [
    { 
      title: 'Total Contributions', 
      value: user.totalContributions.toString(), 
      icon: FileText, 
      color: 'text-blue-600',
      change: isPro ? '+3 this month' : 'Upgrade to contribute'
    },
    { 
      title: 'Total Views', 
      value: user.totalViews.toLocaleString(), 
      icon: Eye, 
      color: 'text-green-600',
      change: isPro ? '+1.2K this month' : ''
    },
    { 
      title: 'Total Likes', 
      value: isPro ? mockUserActivity.totalLikes.toString() : '0', 
      icon: Heart, 
      color: 'text-red-600',
      change: isPro ? '+45 this month' : 'Upgrade to like posts'
    },
    { 
      title: 'Comments Made', 
      value: isPro ? mockUserActivity.totalComments.toString() : '0', 
      icon: MessageCircle, 
      color: 'text-purple-600',
      change: isPro ? '+12 this month' : 'Upgrade to comment'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                  {user.verified && (
                    <Star className="w-6 h-6 text-blue-500 fill-current" />
                  )}
                  {isPro && (
                    <Crown className="w-6 h-6 text-yellow-500" />
                  )}
                </div>
                <p className="text-gray-600">{user.university}</p>
                <div className="flex items-center gap-4 mt-1">
                  <Badge variant={isPro ? 'default' : 'secondary'} className="text-sm">
                    {isPro ? 'Pro Member' : 'Free Member'}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    Joined {new Date(user.joinDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </Button>
              <Button 
                variant="outline" 
                onClick={logout}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Free User Upgrade Prompt */}
        {!isPro && (
          <div className="mb-8">
            <UpgradePrompt />
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.color} bg-gray-50 rounded-2xl flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="posts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-none lg:inline-flex bg-white/70 backdrop-blur-md">
            <TabsTrigger value="posts">My Posts</TabsTrigger>
            <TabsTrigger value="activity" disabled={!isPro}>
              {isPro ? 'Activity' : 'Activity (Pro)'}
            </TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">My Contributions</h2>
              {isPro && (
                <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  <Link to="/upload">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload New Content
                  </Link>
                </Button>
              )}
            </div>

            {isPro ? (
              <div className="space-y-4">
                {mockUserPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardContent className="p-12 text-center">
                  <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Content Yet</h3>
                  <p className="text-gray-600 mb-6">
                    Upgrade to Pro to start uploading and sharing your SDG contributions with the world.
                  </p>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Pro
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            {isPro ? (
              <div className="grid md:grid-cols-2 gap-6">
                {/* Recent Likes */}
                <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-red-500" />
                      Recent Likes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockUserActivity.recentLikes.map(like => (
                        <div key={like.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <Heart className="w-4 h-4 text-red-500 mt-1 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="font-medium text-sm text-gray-900 line-clamp-1">
                              {like.postTitle}
                            </p>
                            <p className="text-xs text-gray-500">by {like.author}</p>
                            <p className="text-xs text-gray-400">{like.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Comments */}
                <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-blue-500" />
                      Recent Comments
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockUserActivity.recentComments.map(comment => (
                        <div key={comment.id} className="p-3 bg-gray-50 rounded-lg">
                          <p className="font-medium text-sm text-gray-900 mb-1">
                            {comment.postTitle}
                          </p>
                          <p className="text-sm text-gray-700 mb-2">"{comment.comment}"</p>
                          <p className="text-xs text-gray-400">{comment.timestamp}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardContent className="p-12 text-center">
                  <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Activity Tracking</h3>
                  <p className="text-gray-600 mb-6">
                    Upgrade to Pro to track your likes, comments, and engagement with the community.
                  </p>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Pro
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-500" />
                  Impact Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isPro && user.totalContributions > 0 ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-xl">
                        <div className="text-2xl font-bold text-blue-600">85%</div>
                        <div className="text-sm text-gray-600">Approval Rate</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-xl">
                        <div className="text-2xl font-bold text-green-600">4.8</div>
                        <div className="text-sm text-gray-600">Avg Rating</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-xl">
                        <div className="text-2xl font-bold text-purple-600">12</div>
                        <div className="text-sm text-gray-600">SDGs Covered</div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Content Performance</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Views this month</span>
                          <span className="font-medium">1,234</span>
                        </div>
                        <Progress value={75} className="h-2" />
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Engagement rate</span>
                          <span className="font-medium">8.5%</span>
                        </div>
                        <Progress value={85} className="h-2" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {isPro ? 'No Data Yet' : 'Analytics Available'}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {isPro 
                        ? 'Upload some content to see your impact analytics here.'
                        : 'Upgrade to Pro to access detailed analytics about your content performance.'
                      }
                    </p>
                    {isPro ? (
                      <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                        <Link to="/upload">
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Your First Post
                        </Link>
                      </Button>
                    ) : (
                      <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                        <Crown className="w-4 h-4 mr-2" />
                        Upgrade to Pro
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
