
import React, { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Button } from '@/components/common/Button';
import { Logo } from '@/components/common/Logo';
import { Home } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-background to-secondary/20 p-6">
      <div className="max-w-md w-full text-center space-y-6 animate-fade-in">
        <Logo size="lg" />
        
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Page not found</p>
        
        <div className="bg-card border border-border p-6 rounded-xl shadow-sm text-center">
          <p className="mb-6 text-foreground">
            The page you are looking for doesn't exist or has been moved.
          </p>
          
          <Link to="/">
            <Button leftIcon={<Home size={16} />} className="mx-auto">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
