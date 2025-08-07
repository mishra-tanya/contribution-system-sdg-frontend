import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  university: string;
  avatar: string;
  plan: 'free' | 'pro';
  verified: boolean;
  joinDate: string;
  lastActive: string;
  totalContributions: number;
  totalViews: number;
  totalLikes: number;
  status: 'active' | 'suspended' | 'pending';
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  register: (userData: any) => Promise<{ success: boolean; error?: string }>;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for authentication
const mockUsers: Record<string, { password: string; user: User }> = {
  'sarah.mitchell@stanford.edu': {
    password: 'password123',
    user: {
      id: '1',
      name: 'Sarah Mitchell',
      email: 'sarah.mitchell@stanford.edu',
      university: 'Stanford University',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b169?w=150&h=150&fit=crop&crop=face',
      plan: 'pro',
      verified: true,
      joinDate: '2024-01-15',
      lastActive: '2024-01-20',
      totalContributions: 12,
      totalViews: 15420,
      totalLikes: 892,
      status: 'active'
    }
  },
  'alex.chen@mit.edu': {
    password: 'password123',
    user: {
      id: '2',
      name: 'Alex Chen',
      email: 'alex.chen@mit.edu',
      university: 'MIT',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      plan: 'pro',
      verified: true,
      joinDate: '2024-01-10',
      lastActive: '2024-01-19',
      totalContributions: 8,
      totalViews: 9834,
      totalLikes: 567,
      status: 'active'
    }
  },
  'maria.rodriguez@barcelona.edu': {
    password: 'password123',
    user: {
      id: '3',
      name: 'Maria Rodriguez',
      email: 'maria.rodriguez@barcelona.edu',
      university: 'Universidad de Barcelona',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      plan: 'free',
      verified: false,
      joinDate: '2024-01-08',
      lastActive: '2024-01-18',
      totalContributions: 3,
      totalViews: 2145,
      totalLikes: 123,
      status: 'active'
    }
  },
  'demo@example.com': {
    password: 'demo123',
    user: {
      id: '999',
      name: 'Demo User',
      email: 'demo@example.com',
      university: 'Demo University',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      plan: 'free',
      verified: false,
      joinDate: '2024-01-01',
      lastActive: '2024-01-20',
      totalContributions: 0,
      totalViews: 0,
      totalLikes: 0,
      status: 'active'
    }
  }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored authentication
    const storedUser = localStorage.getItem('sdg_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        localStorage.removeItem('sdg_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userData = mockUsers[email.toLowerCase()];
    
    if (!userData) {
      setIsLoading(false);
      return { success: false, error: 'User not found' };
    }
    
    if (userData.password !== password) {
      setIsLoading(false);
      return { success: false, error: 'Invalid password' };
    }
    
    const loggedInUser = { ...userData.user, lastActive: new Date().toISOString() };
    setUser(loggedInUser);
    localStorage.setItem('sdg_user', JSON.stringify(loggedInUser));
    setIsLoading(false);
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sdg_user');
  };

  const register = async (userData: any): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Check if user already exists
    if (mockUsers[userData.email.toLowerCase()]) {
      setIsLoading(false);
      return { success: false, error: 'User already exists' };
    }
    
    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name: `${userData.firstName} ${userData.lastName}`,
      email: userData.email,
      university: userData.university,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      plan: userData.plan || 'free',
      verified: false,
      joinDate: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      totalContributions: 0,
      totalViews: 0,
      totalLikes: 0,
      status: 'active'
    };
    
    // Store in mock database
    mockUsers[userData.email.toLowerCase()] = {
      password: userData.password,
      user: newUser
    };
    
    setUser(newUser);
    localStorage.setItem('sdg_user', JSON.stringify(newUser));
    setIsLoading(false);
    
    return { success: true };
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('sdg_user', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    register,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
