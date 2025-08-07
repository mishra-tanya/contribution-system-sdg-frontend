import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Upload as UploadIcon, 
  FileText, 
  Image, 
  AlertCircle, 
  Check, 
  X, 
  Crown,
  Sparkles,
  Globe,
  Target,
  Info,
  Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { sdgCategories } from '@/data/mockData';

interface UploadFile {
  file: File;
  preview?: string;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

const allowedFileTypes = {
  'Essays': ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  'Posters': ['image/jpeg', 'image/png', 'application/pdf'],
  'Paintings': ['image/jpeg', 'image/png'],
  'Infographics': ['image/jpeg', 'image/png', 'application/pdf', 'image/svg+xml']
};

const contentTypes = ['Essays', 'Posters', 'Paintings', 'Infographics'];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export default function Upload() {
  const [selectedSDG, setSelectedSDG] = useState('');
  const [contentType, setContentType] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadFile[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/signin');
      return;
    }

    if (user.plan === 'free') {
      setShowPaywall(true);
    }
  }, [user, navigate]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const validateFileType = (file: File, type: string) => {
    const allowedTypes = allowedFileTypes[type as keyof typeof allowedFileTypes];
    return allowedTypes.includes(file.type);
  };

  const validateFileSize = (file: File) => {
    return file.size <= MAX_FILE_SIZE;
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!user || user.plan === 'free') {
      setShowPaywall(true);
      return;
    }

    if (!contentType) {
      alert('Please select a content type first');
      return;
    }

    if (!files) return;

    const fileArray = Array.from(files);
    const newFiles: UploadFile[] = fileArray.map(file => {
      let status: 'pending' | 'error' = 'pending';
      let error: string | undefined;

      if (!validateFileSize(file)) {
        status = 'error';
        error = `File size exceeds 10MB limit (${(file.size / 1024 / 1024).toFixed(1)}MB)`;
      } else if (!validateFileType(file, contentType)) {
        status = 'error';
        error = `Invalid file type for ${contentType}`;
      }

      return {
        file,
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
        progress: 0,
        status,
        error
      };
    });

    setUploadedFiles(prev => [...prev, ...newFiles]);
  }, [contentType, user]);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const simulateUpload = (index: number) => {
    const interval = setInterval(() => {
      setUploadedFiles(prev => prev.map((file, i) => {
        if (i === index && file.status === 'uploading') {
          const newProgress = Math.min(file.progress + 10, 100);
          return {
            ...file,
            progress: newProgress,
            status: newProgress === 100 ? 'success' : 'uploading'
          };
        }
        return file;
      }));
    }, 200);

    setTimeout(() => clearInterval(interval), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user || user.plan === 'free') {
      setShowPaywall(true);
      return;
    }

    if (!selectedSDG || !contentType || !title || !description || uploadedFiles.length === 0) {
      alert('Please fill in all required fields and upload at least one file');
      return;
    }

    const validFiles = uploadedFiles.filter(f => f.status !== 'error');
    if (validFiles.length === 0) {
      alert('Please upload valid files');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate upload process
    validFiles.forEach((file, index) => {
      setUploadedFiles(prev => prev.map((f, i) => 
        f === file ? { ...f, status: 'uploading' as const } : f
      ));
      simulateUpload(uploadedFiles.indexOf(file));
    });

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Submission sent for review! You will receive an email notification once it\'s reviewed.');
      // Reset form
      setSelectedSDG('');
      setContentType('');
      setTitle('');
      setDescription('');
      setUploadedFiles([]);
    }, 3000);
  };

  const selectedSDGData = sdgCategories.find(sdg => sdg.number.toString() === selectedSDG);

  if (showPaywall) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="max-w-md bg-white/70 backdrop-blur-md border-0 shadow-2xl">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Crown className="w-8 h-8 text-white" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Upgrade to Pro</h2>
            <p className="text-gray-600 mb-6">
              Content upload is available for Pro users only. Upgrade your account to start sharing your SDG contributions with the world.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Check className="w-4 h-4 text-green-500" />
                Upload unlimited content
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Check className="w-4 h-4 text-green-500" />
                Priority review process
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Check className="w-4 h-4 text-green-500" />
                Analytics dashboard
              </div>
            </div>
            
            <div className="space-y-3">
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                Upgrade to Pro - $9.99/month
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setShowPaywall(false)}
              >
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="animate-float mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto">
              <UploadIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Share Your <span className="text-gradient">SDG Impact</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload your essays, posters, paintings, or infographics to contribute to the global conversation on sustainable development
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Content Type Selection */}
          <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Content Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {contentTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setContentType(type)}
                    className={`p-4 rounded-xl border-2 text-center transition-all duration-300 ${
                      contentType === type
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                    }`}
                  >
                    <div className="w-8 h-8 mx-auto mb-2">
                      {type === 'Essays' && <FileText className="w-full h-full text-current" />}
                      {(type === 'Posters' || type === 'Paintings' || type === 'Infographics') && <Image className="w-full h-full text-current" />}
                    </div>
                    <div className="font-medium">{type}</div>
                  </button>
                ))}
              </div>
              
              {contentType && (
                <Alert className="mt-4 border-blue-200 bg-blue-50">
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Supported formats for {contentType}: {' '}
                    {allowedFileTypes[contentType as keyof typeof allowedFileTypes]
                      .map(type => type.split('/')[1].toUpperCase())
                      .join(', ')}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* SDG Selection */}
          <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600" />
                SDG Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <select
                value={selectedSDG}
                onChange={(e) => setSelectedSDG(e.target.value)}
                className="w-full p-4 rounded-xl border-0 bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              >
                <option value="">Select an SDG Goal</option>
                {sdgCategories.map((sdg) => (
                  <option key={sdg.number} value={sdg.number}>
                    SDG {sdg.number}: {sdg.title}
                  </option>
                ))}
              </select>
              
              {selectedSDGData && (
                <div className="mt-4 p-4 rounded-xl" style={{ backgroundColor: `${selectedSDGData.color}15` }}>
                  <div className="flex items-center gap-3">
                    <Badge 
                      style={{ backgroundColor: selectedSDGData.color }} 
                      className="text-white border-0"
                    >
                      SDG {selectedSDGData.number}
                    </Badge>
                    <span className="font-medium text-gray-900">{selectedSDGData.title}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Title and Description */}
          <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-green-600" />
                Content Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a descriptive title for your contribution"
                  className="bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide a detailed description of your work, its purpose, and how it relates to the selected SDG"
                  rows={4}
                  className="bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* File Upload */}
          <Card className="bg-white/70 backdrop-blur-md border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UploadIcon className="w-5 h-5 text-orange-600" />
                Upload Files
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onClick={() => contentType && fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer border-gray-300 hover:border-purple-400 hover:bg-purple-50 ${!contentType ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFileInputChange}
                  accept={contentType ? allowedFileTypes[contentType as keyof typeof allowedFileTypes].join(',') : ''}
                  className="hidden"
                  disabled={!contentType || !user || user.plan === 'free'}
                />
                <UploadIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <div>
                  <p className="text-gray-600 font-medium mb-2">
                    {contentType ? `Drag & drop your ${contentType.toLowerCase()} here, or click to select` : 'Please select a content type first'}
                  </p>
                  <p className="text-sm text-gray-500">
                    Maximum file size: 10MB per file
                  </p>
                </div>
              </div>

              {/* File List */}
              {uploadedFiles.length > 0 && (
                <div className="mt-6 space-y-4">
                  {uploadedFiles.map((uploadFile, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                      {uploadFile.preview && (
                        <img 
                          src={uploadFile.preview} 
                          alt="Preview"
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      )}
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{uploadFile.file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="text-sm text-gray-500 mb-2">
                          {(uploadFile.file.size / 1024 / 1024).toFixed(1)} MB
                        </div>
                        
                        {uploadFile.status === 'error' && (
                          <div className="flex items-center gap-2 text-red-600 text-sm">
                            <AlertCircle className="w-4 h-4" />
                            {uploadFile.error}
                          </div>
                        )}
                        
                        {uploadFile.status === 'uploading' && (
                          <Progress value={uploadFile.progress} className="h-2" />
                        )}
                        
                        {uploadFile.status === 'success' && (
                          <div className="flex items-center gap-2 text-green-600 text-sm">
                            <Check className="w-4 h-4" />
                            Upload complete
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              disabled={isSubmitting || !title || !description || !selectedSDG || !contentType || uploadedFiles.length === 0}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 rounded-xl text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Submitting for Review...
                </>
              ) : (
                <>
                  <Globe className="w-5 h-5 mr-2" />
                  Submit for Review
                </>
              )}
            </Button>
            
            <p className="text-sm text-gray-500 mt-4">
              Your submission will be reviewed by our moderation team and you'll receive an email notification once it's approved.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
