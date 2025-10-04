
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, User } from '@/context/AuthContext';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { Camera, UserPlus, MessageSquare, Settings, Bell } from 'lucide-react';
import { useImageLoading } from '@/utils/animations';
import { cn } from '@/lib/utils';

interface ProfileHeaderProps {
  user: User;
  isOwnProfile: boolean;
  activeTab: string;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  user,
  isOwnProfile,
  activeTab
}) => {
  const navigate = useNavigate();
  const [coverLoaded] = useImageLoading(user.coverPhoto || 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80');
  
  // Profile tabs
  const tabs = [
    { id: 'posts', label: 'Posts' },
    { id: 'about', label: 'About' },
    { id: 'followers', label: 'Followers' }
  ];
  
  // Add portal tab for teacher/principal
  if (user.role === 'teacher' || user.role === 'principal') {
    tabs.push({ id: 'portal', label: 'Portal' });
  }
  
  return (
    <div className="mb-6 animate-fade-in">
      {/* Cover photo */}
      <div className="relative h-48 md:h-64 w-full rounded-xl overflow-hidden">
        <div 
          className={cn(
            "absolute inset-0 bg-center bg-cover transition-opacity duration-1000",
            coverLoaded ? "opacity-100" : "opacity-0"
          )}
          style={{
            backgroundImage: `url(${user.coverPhoto || 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'})`
          }}
        />
        {!coverLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse"></div>
        )}
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        
        {/* Edit cover photo button (only for own profile) */}
        {isOwnProfile && (
          <button className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm text-foreground px-3 py-1.5 rounded-lg text-sm font-medium flex items-center space-x-1 transition-colors hover:bg-background">
            <Camera size={16} />
            <span>Edit Cover</span>
          </button>
        )}
      </div>
      
      {/* Profile info */}
      <div className="relative px-4 pb-0 -mt-16">
        <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-4">
          {/* Profile picture */}
          <div className="relative z-10">
            <Avatar 
              src={user.avatar} 
              alt={user.name} 
              size="xl" 
              className="ring-4 ring-background" 
            />
            
            {/* Edit avatar button */}
            {isOwnProfile && (
              <button className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5">
                <Camera size={14} />
              </button>
            )}
          </div>
          
          {/* Name and buttons */}
          <div className="flex-1 flex flex-col md:flex-row items-start md:items-center justify-between pb-4 w-full">
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground capitalize">{user.role}</p>
            </div>
            
            <div className="flex space-x-2 mt-4 md:mt-0">
              {isOwnProfile ? (
                <>
                  <Button 
                    variant="outline" 
                    leftIcon={<Settings size={16} />}
                    onClick={() => navigate('/settings')}
                  >
                    Edit Profile
                  </Button>
                </>
              ) : (
                <>
                  <Button leftIcon={<UserPlus size={16} />}>
                    Follow
                  </Button>
                  <Button 
                    variant="outline" 
                    leftIcon={<MessageSquare size={16} />}
                  >
                    Message
                  </Button>
                  <Button 
                    variant="outline" 
                    className="px-2"
                  >
                    <Bell size={16} />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex space-x-1 border-b border-border mt-6 overflow-x-auto">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              to={`/profile/${tab.id === 'posts' ? '' : tab.id}`}
              className={cn(
                "px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                activeTab === tab.id 
                  ? "text-primary border-b-2 border-primary" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
