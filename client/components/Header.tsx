import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useNotifications } from '@/contexts/NotificationContext';
import { Menu, X, Globe, Upload, Users, Shield, Star, ChevronDown, Search, Bell, User as UserIcon, Settings, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import NotificationPanel from '@/components/NotificationPanel';

const navigation = [
  { name: 'Home', href: '/', icon: Globe },
  { name: 'Explore', href: '/explore', icon: Star },
  { name: 'Upload', href: '/upload', icon: Upload },
  { name: 'Community', href: '/community', icon: Users },
  { name: 'Admin', href: '/admin', icon: Shield },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-purple-100 shadow-lg">
      <div className="container mx-auto px-4 max-w-full overflow-hidden">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 lg:gap-4 group flex-shrink-0">
            <div className="relative">
              <div className="w-8 lg:w-12 h-8 lg:h-12 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-xl lg:rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                <Globe className="w-4 lg:w-7 h-4 lg:h-7 text-white" />
              </div>
              <div className="absolute -top-0.5 lg:-top-1 -right-0.5 lg:-right-1 w-2 lg:w-4 h-2 lg:h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <div className="text-lg lg:text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                SDG Impact
              </div>
              <div className="text-xs text-gray-500 -mt-1 font-medium">Student Platform</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-2 lg:py-3 rounded-xl lg:rounded-2xl font-medium transition-all duration-300 hover:scale-105 relative group text-sm lg:text-base",
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                      : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
                  )}
                >
                  <item.icon className="w-4 lg:w-5 h-4 lg:h-5" />
                  <span className="hidden lg:block">{item.name}</span>
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-1 lg:gap-3 flex-shrink-0">
            {user ? (
              <>
                {/* Notifications - only for logged in users */}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="relative p-2 lg:p-3 rounded-xl lg:rounded-2xl hover:bg-purple-50 transition-all duration-300"
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                >
                  <Bell className="w-4 lg:w-5 h-4 lg:h-5 text-gray-600" />
                  {unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 min-w-[16px] lg:min-w-[20px] h-4 lg:h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-medium px-1">
                        {unreadCount > 99 ? '99+' : unreadCount}
                      </span>
                    </div>
                  )}
                </Button>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-1 lg:gap-3 p-1 lg:p-2 rounded-xl lg:rounded-2xl hover:bg-purple-50 transition-all duration-300"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-6 lg:w-8 h-6 lg:h-8 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div className="text-left hidden lg:block">
                      <div className="text-sm font-medium text-gray-900 truncate max-w-24">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.plan === 'pro' ? 'Pro Member' : 'Free Member'}</div>
                    </div>
                    <ChevronDown className="w-3 lg:w-4 h-3 lg:h-4 text-gray-600" />
                  </button>

                  {/* User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 lg:w-64 bg-white rounded-xl lg:rounded-2xl shadow-xl border border-gray-200 py-2 z-50">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-gray-900 truncate">{user.name}</div>
                            <div className="text-sm text-gray-500 truncate">{user.email}</div>
                            <div className="text-xs text-purple-600 font-medium">
                              {user.plan === 'pro' ? '👑 Pro Member' : '🆓 Free Member'}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="py-2">
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-purple-50 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <UserIcon className="w-4 h-4" />
                          Dashboard
                        </Link>

                        {user.plan === 'pro' && (
                          <Link
                            to="/upload"
                            className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-purple-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Upload className="w-4 h-4" />
                            Upload Content
                          </Link>
                        )}

                        <Link
                          to="/settings"
                          className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-purple-50 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <Settings className="w-4 h-4" />
                          Settings
                        </Link>

                        {user.plan === 'free' && (
                          <button className="flex items-center gap-3 px-4 py-2 text-purple-600 hover:bg-purple-50 transition-colors w-full text-left">
                            <Crown className="w-4 h-4" />
                            Upgrade to Pro
                          </button>
                        )}

                        <hr className="my-2 border-gray-100" />

                        <button
                          onClick={() => {
                            logout();
                            setIsUserMenuOpen(false);
                          }}
                          className="flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                        >
                          <X className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Auth Buttons for non-logged in users */
              <div className="flex items-center gap-2 lg:gap-3 pl-2 lg:pl-3 border-l border-gray-200">
                <Button
                  variant="outline"
                  className="rounded-xl lg:rounded-2xl border-2 border-purple-200 hover:bg-purple-50 hover:border-purple-300 transition-all duration-300 text-xs lg:text-sm px-2 lg:px-4"
                  asChild
                >
                  <Link to="/signin">Sign In</Link>
                </Button>
                <Button
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-xs lg:text-sm px-2 lg:px-4"
                  asChild
                >
                  <Link to="/signup">Get Started</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 flex-shrink-0"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50/80 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-purple-500 text-sm"
            />
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-purple-100 bg-white/95 backdrop-blur-sm rounded-b-2xl">
            <nav className="flex flex-col gap-1 mb-4 px-4">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300",
                      isActive
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                        : "text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
            
            {/* Mobile Actions */}
            <div className="flex flex-col gap-3 pt-3 border-t border-purple-100 px-4">
              {user ? (
                <>
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 text-sm truncate">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.plan === 'pro' ? '👑 Pro Member' : '🆓 Free Member'}</div>
                    </div>
                  </div>

                  <Button variant="outline" className="rounded-xl py-2 text-sm" asChild>
                    <Link to="/dashboard" onClick={() => setIsOpen(false)}>
                      <UserIcon className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="rounded-xl py-2 text-red-600 border-red-200 hover:bg-red-50 text-sm"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" className="rounded-xl border-2 py-2 text-sm" asChild>
                    <Link to="/signin" onClick={() => setIsOpen(false)}>Sign In</Link>
                  </Button>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl py-2 text-sm" asChild>
                    <Link to="/signup" onClick={() => setIsOpen(false)}>Get Started Free</Link>
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Notifications */}
            {user && (
              <div className="flex justify-center mt-3 pt-3 border-t border-purple-100">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="relative p-2 rounded-xl"
                  onClick={() => {
                    setIsNotificationOpen(!isNotificationOpen);
                    setIsOpen(false);
                  }}
                >
                  <Bell className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="text-sm">Notifications</span>
                  {unreadCount > 0 && (
                    <div className="absolute -top-1 -right-1 min-w-[18px] h-4 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-medium px-1">
                        {unreadCount > 99 ? '99+' : unreadCount}
                      </span>
                    </div>
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Notification Panel */}
      <NotificationPanel 
        isOpen={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
      />
    </header>
  );
}
