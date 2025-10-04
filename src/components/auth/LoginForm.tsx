
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/common/Button';
import { toast } from 'sonner';

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please enter both email and password');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await login(email, password);
      toast.success('Logged in successfully!');
      navigate('/');
    } catch (error) {
      let message = 'Invalid email or password';
      if (error instanceof Error) {
        message = error.message;
      }
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleDemoLogin = async (role: string) => {
    setIsSubmitting(true);
    
    try {
      let demoEmail = '';
      
      switch (role) {
        case 'student':
          demoEmail = 'student@example.com';
          break;
        case 'teacher':
          demoEmail = 'teacher@example.com';
          break;
        case 'principal':
          demoEmail = 'principal@example.com';
          break;
        case 'parent':
          demoEmail = 'parent@example.com';
          break;
        default:
          demoEmail = 'student@example.com';
      }
      
      await login(demoEmail, 'password');
      toast.success(`Logged in as ${role}!`);
      navigate('/');
    } catch (error) {
      toast.error('Demo login failed');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="space-y-6 animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all duration-200"
            placeholder="your@email.com"
            disabled={isSubmitting}
          />
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="password" className="block text-sm font-medium">
              Password
            </label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all duration-200"
            placeholder="••••••••"
            disabled={isSubmitting}
          />
        </div>
        
        <Button
          type="submit"
          fullWidth
          loading={isSubmitting}
          className="mt-6"
        >
          Sign in
        </Button>
      </form>
      
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with demo account
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          fullWidth
          onClick={() => handleDemoLogin('student')}
          disabled={isSubmitting}
        >
          Student
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={() => handleDemoLogin('teacher')}
          disabled={isSubmitting}
        >
          Teacher
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={() => handleDemoLogin('principal')}
          disabled={isSubmitting}
        >
          Principal
        </Button>
        <Button
          variant="outline"
          fullWidth
          onClick={() => handleDemoLogin('parent')}
          disabled={isSubmitting}
        >
          Parent
        </Button>
      </div>
      
      <div className="text-center text-sm">
        <span className="text-muted-foreground">Don't have an account?</span>{' '}
        <Link to="/signup" className="font-medium text-primary hover:underline">
          Sign up
        </Link>
      </div>
    </div>
  );
};
