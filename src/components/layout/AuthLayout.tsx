
import React from 'react';
import { Logo } from '@/components/common/Logo';
import { useImageLoading } from '@/utils/animations';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle
}) => {
  const [bgLoaded] = useImageLoading('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80');
  
  return (
    <div className="min-h-screen w-full flex">
      {/* Left side - Auth form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 py-12 lg:px-16">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <Logo size="lg" />
            <h2 className="mt-6 text-2xl font-bold tracking-tight">{title}</h2>
            {subtitle && (
              <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          
          <div className="mt-10">{children}</div>
        </div>
      </div>
      
      {/* Right side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <div 
          className={`absolute inset-0 transition-opacity duration-1000 ${bgLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-primary/30" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-md p-8 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">Welcome to EduConnect</h3>
            <p className="text-lg">
              Connect with your educational community in one seamless platform.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
