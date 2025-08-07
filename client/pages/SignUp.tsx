import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, Globe, Mail, Lock, User, GraduationCap, ArrowRight, Sparkles, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('free');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    university: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);

    const result = await register({
      ...formData,
      plan: selectedPlan
    });

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Registration failed');
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-sdg-pattern opacity-20"></div>
      
      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Side - Branding */}
          <div className="text-center lg:text-left lg:pr-8">
            <div className="animate-float mb-8">
              <div className="flex items-center gap-4 justify-center lg:justify-start mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Globe className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gradient">SDG Impact</h1>
                  <p className="text-gray-600">Student Platform</p>
                </div>
              </div>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Start Your
              <br />
              <span className="text-gradient">Impact Journey</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of students worldwide creating meaningful content for the UN's 17 Sustainable Development Goals.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 bg-white/40 backdrop-blur-sm rounded-xl p-4">
                <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0" />
                <span className="text-gray-700">Connect with global changemakers</span>
              </div>
              <div className="flex items-center gap-3 bg-white/40 backdrop-blur-sm rounded-xl p-4">
                <GraduationCap className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <span className="text-gray-700">Showcase your SDG contributions</span>
              </div>
              <div className="flex items-center gap-3 bg-white/40 backdrop-blur-sm rounded-xl p-4">
                <Crown className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                <span className="text-gray-700">Get recognized for your impact</span>
              </div>
            </div>

            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/signin" className="font-semibold text-purple-600 hover:text-purple-700 hover:underline">
                Sign in here
              </Link>
            </p>
          </div>

          {/* Middle - Plan Selection */}
          <div className="lg:px-4">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Choose Your Plan</h3>
            
            <div className="space-y-4">
              {/* Free Plan */}
              <div 
                className={`cursor-pointer rounded-2xl border-2 transition-all duration-300 ${
                  selectedPlan === 'free' 
                    ? 'border-purple-500 bg-purple-50' 
                    : 'border-gray-200 bg-white/60 hover:border-purple-300'
                }`}
                onClick={() => setSelectedPlan('free')}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xl font-bold text-gray-800">Free Explorer</h4>
                    <Badge variant="secondary">$0/month</Badge>
                  </div>
                  <p className="text-gray-600 mb-4">Perfect for browsing and discovering</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Browse all published contributions
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Filter by SDG categories
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      Cannot upload content
                    </li>
                  </ul>
                </div>
              </div>

              {/* Pro Plan */}
              <div 
                className={`cursor-pointer rounded-2xl border-2 transition-all duration-300 relative ${
                  selectedPlan === 'pro' 
                    ? 'border-purple-500 bg-purple-50' 
                    : 'border-gray-200 bg-white/60 hover:border-purple-300'
                }`}
                onClick={() => setSelectedPlan('pro')}
              >
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  Recommended
                </Badge>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-xl font-bold text-gray-800">Pro Contributor</h4>
                    <Badge variant="secondary">$9.99/month</Badge>
                  </div>
                  <p className="text-gray-600 mb-4">For active content creators</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      All Free features included
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Upload unlimited content
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Priority review process
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Analytics dashboard
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Sign Up Form */}
          <div>
            <Card className="bg-white/70 backdrop-blur-md border-0 shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Create Account</h3>
                  <p className="text-gray-600">Join the global SDG community</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                          id="firstName"
                          type="text"
                          placeholder="John"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className="pl-11 py-3 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="py-3 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="john.doe@university.edu"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="pl-11 py-3 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                  </div>

                  {/* University */}
                  <div>
                    <label htmlFor="university" className="block text-sm font-medium text-gray-700 mb-2">
                      University/Institution
                    </label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="university"
                        type="text"
                        placeholder="Your University Name"
                        value={formData.university}
                        onChange={(e) => handleInputChange('university', e.target.value)}
                        className="pl-11 py-3 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        className="pl-11 pr-11 py-3 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="pl-11 pr-11 py-3 bg-white/80 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-3">
                    <input 
                      type="checkbox" 
                      className="mt-1 rounded border-gray-300 text-purple-600 focus:ring-purple-500" 
                      required
                    />
                    <span className="text-sm text-gray-600">
                      I agree to the{' '}
                      <Link to="/terms" className="text-purple-600 hover:underline">Terms of Service</Link>
                      {' '}and{' '}
                      <Link to="/privacy" className="text-purple-600 hover:underline">Privacy Policy</Link>
                    </span>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                      {error}
                    </div>
                  )}

                  {/* Create Account Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        Create Your Account
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
