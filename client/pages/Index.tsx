import { Link } from 'react-router-dom';
import { useState } from 'react';
import ContentModal from '@/components/ContentModal';
import { 
  Globe, 
  Users, 
  Upload, 
  Heart, 
  Lightbulb, 
  Leaf,
  Target,
  Award,
  BookOpen,
  Sparkles,
  TrendingUp,
  Star,
  ChevronRight,
  Play,
  MessageCircle,
  Share2,
  Bookmark,
  MoreVertical,
  Eye,
  ThumbsUp,
  FileText,
  Image,
  Download,
  Calendar,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const sdgGoals = [
  { id: 1, title: "No Poverty", color: "#E5243B", icon: Target },
  { id: 2, title: "Zero Hunger", color: "#DDA63A", icon: Heart },
  { id: 3, title: "Good Health", color: "#4C9F38", icon: Heart },
  { id: 4, title: "Quality Education", color: "#C5192D", icon: BookOpen },
  { id: 5, title: "Gender Equality", color: "#FF3A21", icon: Users },
  { id: 6, title: "Clean Water", color: "#26BDE2", icon: Globe },
  { id: 7, title: "Clean Energy", color: "#FCC30B", icon: Lightbulb },
  { id: 8, title: "Decent Work", color: "#A21942", icon: TrendingUp },
];

const recentContributions = [
  {
    id: 1,
    author: {
      name: "Sarah Mitchell",
      university: "Stanford University",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b169?w=150&h=150&fit=crop&crop=face",
      verified: true
    },
    type: "PDF Document",
    title: "Climate Change Adaptation Strategies for Coastal Communities",
    description: "A comprehensive research paper examining how coastal communities worldwide are adapting to rising sea levels and extreme weather events. This study analyzes 15 different adaptation strategies across 6 continents.",
    sdg: { number: 13, title: "Climate Action", color: "#3F7E44" },
    timestamp: "3 hours ago",
    content: {
      type: "pdf",
      thumbnail: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?w=600&h=400&fit=crop",
      pages: 24,
      size: "2.4 MB"
    },
    engagement: {
      likes: 127,
      comments: 18,
      shares: 24,
      views: 1250
    },
    featured: true
  },
  {
    id: 2,
    author: {
      name: "Alex Chen",
      university: "MIT",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      verified: true
    },
    type: "Infographic",
    title: "Renewable Energy Adoption Worldwide - 2024 Data Visualization",
    description: "Interactive infographic showing the global progress of renewable energy adoption, highlighting success stories and areas needing improvement.",
    sdg: { number: 7, title: "Clean Energy", color: "#FCC30B" },
    timestamp: "5 hours ago",
    content: {
      type: "image",
      thumbnail: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop",
      dimensions: "1920x1080",
      size: "856 KB"
    },
    engagement: {
      likes: 89,
      comments: 12,
      shares: 31,
      views: 987
    },
    featured: false
  },
  {
    id: 3,
    author: {
      name: "Maria Rodriguez",
      university: "Universidad de Barcelona",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      verified: false
    },
    type: "Digital Painting",
    title: "Vision of Sustainable Cities: Art Meets Urban Planning",
    description: "A digital artwork depicting a futuristic sustainable city with integrated green spaces, renewable energy systems, and community-centered design.",
    sdg: { number: 11, title: "Sustainable Cities", color: "#FD9D24" },
    timestamp: "1 day ago",
    content: {
      type: "image",
      thumbnail: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
      dimensions: "2400x1600",
      size: "1.2 MB"
    },
    engagement: {
      likes: 156,
      comments: 23,
      shares: 45,
      views: 1876
    },
    featured: true
  },
  {
    id: 4,
    author: {
      name: "James Wilson",
      university: "Oxford University",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      verified: true
    },
    type: "Research Essay",
    title: "Breaking Educational Barriers: Technology's Role in Global Learning Access",
    description: "An analysis of how digital technologies are democratizing education access in underserved communities across Africa and Asia.",
    sdg: { number: 4, title: "Quality Education", color: "#C5192D" },
    timestamp: "2 days ago",
    content: {
      type: "pdf",
      thumbnail: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=400&fit=crop",
      pages: 18,
      size: "1.8 MB"
    },
    engagement: {
      likes: 203,
      comments: 34,
      shares: 67,
      views: 2341
    },
    featured: false
  }
];

const stats = [
  { number: "10,000+", label: "Student Contributors", icon: Users },
  { number: "25,000+", label: "SDG Projects", icon: Target },
  { number: "17", label: "Global Goals", icon: Globe },
  { number: "150+", label: "Countries", icon: Award }
];

function ContributionCard({ contribution, onClick }: {
  contribution: typeof recentContributions[0];
  onClick: (contribution: typeof recentContributions[0]) => void;
}) {
  return (
    <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg hover:shadow-xl transition-all duration-300 mb-6 cursor-pointer" onClick={() => onClick(contribution)}>
      <CardContent className="p-0">
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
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
            <Button variant="ghost" size="sm" className="text-gray-400">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pb-4">
          <h2 className="text-xl font-bold text-gray-900 mb-2">{contribution.title}</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{contribution.description}</p>
          
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
            <FileText className="w-4 h-4" />
            <span>{contribution.type}</span>
            <span className="mx-2">•</span>
            <span>{contribution.content.type === 'pdf' ? `${contribution.content.pages} pages` : contribution.content.dimensions}</span>
            <span className="mx-2">•</span>
            <span>{contribution.content.size}</span>
          </div>
        </div>

        {/* Media Content */}
        <div className="relative group cursor-pointer">
          <img 
            src={contribution.content.thumbnail} 
            alt={contribution.title}
            className="w-full h-80 object-cover"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
            <Button
              className="opacity-0 group-hover:opacity-100 bg-white/90 text-gray-900 hover:bg-white transform scale-95 group-hover:scale-100 transition-all duration-300"
              onClick={(e) => {
                e.stopPropagation();
                onClick(contribution);
              }}
            >
              {contribution.content.type === 'pdf' ? (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  View PDF
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  View Full Image
                </>
              )}
            </Button>
          </div>
          {contribution.featured && (
            <div className="absolute top-4 right-4">
              <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
                <Star className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            </div>
          )}
        </div>

        {/* Engagement */}
        <div className="p-6 pt-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <ThumbsUp className="w-4 h-4" />
                {contribution.engagement.likes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" />
                {contribution.engagement.comments}
              </span>
              <span className="flex items-center gap-1">
                <Share2 className="w-4 h-4" />
                {contribution.engagement.shares}
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {contribution.engagement.views} views
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 rounded-full">
                <ThumbsUp className="w-4 h-4 mr-2" />
                Like
              </Button>
              <Button variant="outline" size="sm" className="flex-1 rounded-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Comment
              </Button>
              <Button variant="outline" size="sm" className="flex-1 rounded-full">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
            <Button variant="ghost" size="sm">
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Index() {
  const [selectedContribution, setSelectedContribution] = useState<typeof recentContributions[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleContributionClick = (contribution: typeof recentContributions[0]) => {
    setSelectedContribution(contribution);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedContribution(null);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 bg-sdg-pattern opacity-30"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="animate-float mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 text-sm font-medium text-gray-700 mb-6 border border-white/30">
              <Sparkles className="w-4 h-4 text-purple-600" />
              Empowering Students for Global Impact
              <Star className="w-4 h-4 text-yellow-500" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">SDG Impact</span>
            <br />
            <span className="text-gray-800">Platform</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of students worldwide creating meaningful content that drives progress towards the UN's 17 Sustainable Development Goals
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300" asChild>
              <Link to="/signup">
                <Upload className="w-5 h-5 mr-2" />
                Start Contributing
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-4 rounded-full text-lg font-semibold border-2 hover:bg-white/50 backdrop-blur-sm"
              asChild
            >
              <Link to="/explore">
                <Play className="w-5 h-5 mr-2" />
                Explore Projects
              </Link>
            </Button>
          </div>

          {/* Animated Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="animate-bounce-slow bg-white/30 backdrop-blur-md rounded-2xl p-6 border border-white/40 hover:bg-white/40 transition-all duration-300"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-purple-600" />
                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDG Goals Marquee */}
      <section className="py-8 bg-white/50 backdrop-blur-sm border-y border-white/60 overflow-hidden">
        <div className="marquee flex gap-8 whitespace-nowrap">
          {[...sdgGoals, ...sdgGoals].map((goal, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-white shadow-lg hover:scale-105 transition-transform duration-300"
              style={{ backgroundColor: goal.color }}
            >
              <goal.icon className="w-5 h-5" />
              SDG {goal.id}: {goal.title}
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Feed */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Latest <span className="text-gradient">Student Contributions</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover inspiring work from students around the world making real impact on global challenges
            </p>
          </div>

          {/* Contribution Feed */}
          <div className="space-y-6">
            {recentContributions.map((contribution) => (
              <ContributionCard key={contribution.id} contribution={contribution} onClick={handleContributionClick} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button 
              size="lg"
              variant="outline" 
              className="px-8 py-4 rounded-full border-2 hover:bg-white/50 backdrop-blur-sm"
              asChild
            >
              <Link to="/explore">
                View All Contributions
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-12 md:p-16 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Ready to Make Impact?
              </h2>
              <p className="text-lg md:text-xl mb-12 opacity-90 max-w-2xl mx-auto">
                Join thousands of students who are already creating change. Start your SDG journey today and showcase your passion for a sustainable future.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button 
                  size="lg" 
                  className="bg-white text-purple-600 hover:bg-gray-100 px-10 py-4 rounded-full text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  asChild
                >
                  <Link to="/signup">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Get Started Free
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-10 py-4 rounded-full text-lg font-bold backdrop-blur-sm"
                  asChild
                >
                  <Link to="/explore">
                    <Globe className="w-5 h-5 mr-2" />
                    Explore Community
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Modal */}
      {selectedContribution && (
        <ContentModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          contribution={selectedContribution}
        />
      )}
    </div>
  );
}
