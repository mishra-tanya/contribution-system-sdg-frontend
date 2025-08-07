import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PlaceholderProps {
  title: string;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
  suggestedAction?: string;
}

export default function Placeholder({ 
  title, 
  description, 
  icon: Icon = Sparkles,
  suggestedAction = "Continue exploring or return home to discover more features."
}: PlaceholderProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <div className="animate-float mb-8">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center shadow-xl">
            <Icon className="w-12 h-12 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          {title} <span className="text-gradient">Coming Soon</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          {description}
        </p>
        
        <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/40 shadow-xl mb-8">
          <div className="flex items-center gap-3 text-purple-600 mb-3">
            <MessageCircle className="w-5 h-5" />
            <span className="font-semibold">Need this feature?</span>
          </div>
          <p className="text-gray-600 mb-4">
            {suggestedAction}
          </p>
          <p className="text-sm text-gray-500">
            This page is a placeholder and will be implemented based on user feedback and requirements.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full">
            <Link to="/">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Link>
          </Button>
          
          <Button asChild variant="outline" size="lg" className="rounded-full">
            <Link to="/explore">
              <Sparkles className="w-5 h-5 mr-2" />
              Explore Content
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
