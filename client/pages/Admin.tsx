import { useState } from 'react';
import AdminContentModal from '@/components/AdminContentModal';
import AdminActionsDropdown from '@/components/AdminActionsDropdown';
import AdminBulkMessageModal from '@/components/AdminBulkMessageModal';
import {
  Shield,
  Users,
  FileText,
  Filter,
  Search,
  Check,
  X,
  Eye,
  Calendar,
  TrendingUp,
  AlertCircle,
  Download,
  MoreVertical,
  Star,
  Clock,
  User,
  Mail,
  GraduationCap,
  Activity,
  ThumbsUp,
  MessageCircle,
  Share2,
  BarChart3,
  CheckCircle,
  Target,
  Send,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockUsers, pendingSubmissions, approvedSubmissions, type User, type Submission } from '@/data/mockData';

const stats = [
  { title: 'Total Users', value: '2,847', change: '+12%', icon: Users, color: 'text-blue-600' },
  { title: 'Pending Reviews', value: '23', change: '+5', icon: Clock, color: 'text-orange-600' },
  { title: 'Approved Today', value: '18', change: '+8', icon: Check, color: 'text-green-600' },
  { title: 'Total Content', value: '15,432', change: '+142', icon: FileText, color: 'text-purple-600' },
];

function AdminStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-white/70 backdrop-blur-md border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-green-600 mt-1">{stat.change} from last week</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} bg-gray-50 rounded-2xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SubmissionCard({ submission, onApprove, onReject, onView, onSelect, isSelected }: {
  submission: Submission;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
  onView: (submission: Submission) => void;
  onSelect: (id: string) => void;
  isSelected: boolean;
}) {
  const handleQuickReject = () => {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      onReject(submission.id, reason);
    }
  };

  return (
    <Card className={`bg-white/70 backdrop-blur-md border-0 shadow-lg hover:shadow-xl transition-all duration-300 mb-4 ${isSelected ? 'ring-2 ring-purple-500' : ''}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          {/* Checkbox */}
          <div className="mt-2">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onSelect(submission.id)}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-4 flex-1">
          {/* Content Preview */}
          <div className="lg:w-48 flex-shrink-0">
            <img 
              src={submission.content.thumbnail} 
              alt={submission.title}
              className="w-full h-32 object-cover rounded-xl"
            />
            <div className="mt-2 text-center">
              <Badge 
                style={{ backgroundColor: submission.sdg.color }} 
                className="text-white text-xs border-0"
              >
                SDG {submission.sdg.number}
              </Badge>
            </div>
          </div>

          {/* Content Details */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{submission.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-3">{submission.description}</p>
              </div>
              <Badge variant="outline" className="ml-2">
                {submission.type}
              </Badge>
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={submission.author.avatar} 
                alt={submission.author.name}
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="font-medium text-gray-900 text-sm">{submission.author.name}</p>
                <p className="text-gray-500 text-xs">{submission.author.university}</p>
              </div>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(submission.submittedAt).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-4 h-4" />
                {submission.content.size}
              </div>
              {submission.content.pages && (
                <div>{submission.content.pages} pages</div>
              )}
              {submission.content.dimensions && (
                <div>{submission.content.dimensions}</div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Button 
                onClick={() => onView(submission)}
                variant="outline" 
                size="sm"
                className="flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                View Details
              </Button>
              
              {submission.status === 'pending' && (
                <>
                  <Button 
                    onClick={() => onApprove(submission.id)}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Approve
                  </Button>
                  <Button
                    onClick={handleQuickReject}
                    variant="destructive"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Reject
                  </Button>
                </>
              )}

              <AdminActionsDropdown
                isSubmission={true}
                status={submission.status}
                onViewDetails={() => onView(submission)}
                onApprove={() => submission.status === 'pending' && onApprove(submission.id)}
                onReject={() => submission.status === 'pending' && handleQuickReject()}
                onDownload={() => console.log('Download', submission.id)}
                onFlag={() => console.log('Flag', submission.id)}
                onDelete={() => console.log('Delete', submission.id)}
              />
            </div>
          </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function UserCard({ user }: { user: User }) {
  const getAvatarInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  return (
    <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg hover:shadow-xl transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                {getAvatarInitial(user.name)}
              </div>
              {user.verified && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <Star className="w-3 h-3 text-white fill-current" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{user.name}</h3>
                <div className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                  <FileText className="w-3 h-3" />
                  {user.totalContributions} posts
                </div>
              </div>
              <p className="text-sm text-gray-600">{user.university}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={user.plan === 'pro' ? 'default' : 'secondary'}>
                  {user.plan.toUpperCase()}
                </Badge>
                <Badge variant={
                  user.status === 'active' ? 'default' :
                  user.status === 'pending' ? 'secondary' : 'destructive'
                }>
                  {user.status}
                </Badge>
              </div>
            </div>
          </div>
          <AdminActionsDropdown
            onViewDetails={() => console.log('View user details', user.id)}
            onSendMessage={() => setIsBulkMessageOpen(true)}
            onEdit={() => console.log('Edit user', user.id)}
            onSettings={() => console.log('User settings', user.id)}
            onDelete={() => console.log('Delete user', user.id)}
          />
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            {user.email}
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Joined {new Date(user.joinDate).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Last active {new Date(user.lastActive).toLocaleDateString()}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{user.totalContributions}</div>
            <div className="text-xs text-gray-500">Contributions</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{user.totalViews.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Views</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{user.totalLikes}</div>
            <div className="text-xs text-gray-500">Likes</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState('overview');
  const [userFilter, setUserFilter] = useState('all');
  const [submissionFilter, setSubmissionFilter] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkMessageOpen, setIsBulkMessageOpen] = useState(false);
  const [selectedSubmissions, setSelectedSubmissions] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [submissions, setSubmissions] = useState([...pendingSubmissions, ...approvedSubmissions]);

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.university.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = userFilter === 'all' || user.status === userFilter || user.plan === userFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredSubmissions = submissions
    .filter(submission => {
      const matchesSearch = submission.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           submission.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = submissionFilter === 'all' || submission.status === submissionFilter;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      const dateA = new Date(a.submittedAt).getTime();
      const dateB = new Date(b.submittedAt).getTime();
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

  const handleApprove = (id: string) => {
    setSubmissions(prev => prev.map(sub =>
      sub.id === id
        ? { ...sub, status: 'approved' as const, reviewedAt: new Date().toISOString(), reviewedBy: 'Admin User' }
        : sub
    ));
  };

  const handleReject = (id: string, reason: string) => {
    setSubmissions(prev => prev.map(sub =>
      sub.id === id
        ? { ...sub, status: 'rejected' as const, reviewedAt: new Date().toISOString(), reviewedBy: 'Admin User', rejectionReason: reason }
        : sub
    ));
  };

  const handleViewSubmission = (submission: Submission) => {
    setSelectedSubmission(submission);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSubmission(null);
  };

  const handleSelectSubmission = (id: string) => {
    setSelectedSubmissions(prev =>
      prev.includes(id)
        ? prev.filter(subId => subId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedSubmissions.length === filteredSubmissions.length) {
      setSelectedSubmissions([]);
    } else {
      setSelectedSubmissions(filteredSubmissions.map(sub => sub.id));
    }
  };

  const handleBulkApprove = () => {
    if (selectedSubmissions.length === 0) return;

    if (confirm(`Approve ${selectedSubmissions.length} selected submissions?`)) {
      selectedSubmissions.forEach(id => handleApprove(id));
      setSelectedSubmissions([]);
    }
  };

  const handleBulkReject = () => {
    if (selectedSubmissions.length === 0) return;

    const reason = prompt('Enter rejection reason for all selected submissions:');
    if (reason) {
      selectedSubmissions.forEach(id => handleReject(id, reason));
      setSelectedSubmissions([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600">Manage users, moderate content, and oversee platform operations</p>
              </div>
            </div>
            <Button
              onClick={() => setIsBulkMessageOpen(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Send className="w-4 h-4 mr-2" />
              Send Bulk Message
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <AdminStats />

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-none lg:inline-flex bg-white/70 backdrop-blur-md">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="submissions">Content Moderation</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Submissions */}
              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-500" />
                    Pending Reviews
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingSubmissions.slice(0, 3).map(submission => (
                      <div key={submission.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <img 
                          src={submission.content.thumbnail} 
                          alt={submission.title}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{submission.title}</h4>
                          <p className="text-xs text-gray-500">{submission.author.name}</p>
                        </div>
                        <Badge 
                          style={{ backgroundColor: submission.sdg.color }} 
                          className="text-white text-xs border-0"
                        >
                          SDG {submission.sdg.number}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Users */}
              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-500" />
                    Recent Registrations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockUsers.slice(0, 3).map(user => (
                      <div key={user.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          className="w-12 h-12 object-cover rounded-full"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{user.name}</h4>
                          <p className="text-xs text-gray-500">{user.university}</p>
                        </div>
                        <Badge variant={user.plan === 'pro' ? 'default' : 'secondary'}>
                          {user.plan.toUpperCase()}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="submissions" className="space-y-6">
            {/* Enhanced Filters */}
            <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        placeholder="Search submissions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <select
                      value={submissionFilter}
                      onChange={(e) => setSubmissionFilter(e.target.value)}
                      className="px-4 py-2 rounded-lg border-0 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
                      className="px-4 py-2 rounded-lg border-0 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                    </select>
                  </div>

                  {/* Bulk Actions */}
                  {filteredSubmissions.length > 0 && (
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectedSubmissions.length === filteredSubmissions.length && filteredSubmissions.length > 0}
                            onChange={handleSelectAll}
                            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-sm font-medium text-gray-700">
                            Select All ({filteredSubmissions.length})
                          </span>
                        </label>
                        {selectedSubmissions.length > 0 && (
                          <span className="text-sm text-purple-600 font-medium">
                            {selectedSubmissions.length} selected
                          </span>
                        )}
                      </div>

                      {selectedSubmissions.length > 0 && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={handleBulkApprove}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Approve ({selectedSubmissions.length})
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleBulkReject}
                            variant="destructive"
                          >
                            <X className="w-4 h-4 mr-1" />
                            Reject ({selectedSubmissions.length})
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Submissions List */}
            <div className="space-y-4">
              {filteredSubmissions.map(submission => (
                <SubmissionCard
                  key={submission.id}
                  submission={submission}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onView={handleViewSubmission}
                  onSelect={handleSelectSubmission}
                  isSelected={selectedSubmissions.includes(submission.id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            {/* User Filters */}
            <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <select
                    value={userFilter}
                    onChange={(e) => setUserFilter(e.target.value)}
                    className="px-4 py-2 rounded-lg border-0 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="all">All Users</option>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                    <option value="pro">Pro Users</option>
                    <option value="free">Free Users</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Users Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map(user => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">2,847</div>
                  <div className="text-sm text-gray-600">Total Users</div>
                  <div className="text-xs text-green-600 mt-1">↗ +12% this month</div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">1,245</div>
                  <div className="text-sm text-gray-600">Approved Posts</div>
                  <div className="text-xs text-green-600 mt-1">↗ +8% this month</div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">23</div>
                  <div className="text-sm text-gray-600">Pending Review</div>
                  <div className="text-xs text-orange-600 mt-1">5 new today</div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">85%</div>
                  <div className="text-sm text-gray-600">Approval Rate</div>
                  <div className="text-xs text-green-600 mt-1">↗ +2% this month</div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Analytics */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-500" />
                    Submission Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">This Week</span>
                      <span className="font-medium">45 submissions</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Last Week</span>
                      <span className="font-medium">38 submissions</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gray-400 h-2 rounded-full" style={{ width: '63%' }}></div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">This Month</span>
                      <span className="font-medium">187 submissions</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-green-500" />
                    SDG Category Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { sdg: 'SDG 13: Climate Action', count: 145, percentage: 22 },
                      { sdg: 'SDG 4: Quality Education', count: 123, percentage: 18 },
                      { sdg: 'SDG 3: Good Health', count: 98, percentage: 15 },
                      { sdg: 'SDG 6: Clean Water', count: 87, percentage: 13 },
                      { sdg: 'Others', count: 192, percentage: 32 }
                    ].map((item, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">{item.sdg}</span>
                          <span className="font-medium">{item.count}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Platform Performance */}
            <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-500" />
                  Platform Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl">
                    <div className="text-3xl font-bold text-blue-600 mb-2">98.5%</div>
                    <div className="text-sm text-gray-600 mb-1">Uptime</div>
                    <div className="text-xs text-green-600">All systems operational</div>
                  </div>

                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl">
                    <div className="text-3xl font-bold text-green-600 mb-2">1.2s</div>
                    <div className="text-sm text-gray-600 mb-1">Avg Load Time</div>
                    <div className="text-xs text-green-600">Performance optimized</div>
                  </div>

                  <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl">
                    <div className="text-3xl font-bold text-purple-600 mb-2">4.8/5</div>
                    <div className="text-sm text-gray-600 mb-1">User Satisfaction</div>
                    <div className="text-xs text-green-600">Based on 2,847 reviews</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Admin Content Modal */}
      {selectedSubmission && (
        <AdminContentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          submission={selectedSubmission}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}

      {/* Bulk Message Modal */}
      <AdminBulkMessageModal
        isOpen={isBulkMessageOpen}
        onClose={() => setIsBulkMessageOpen(false)}
      />
    </div>
  );
}
