
import React, { useState } from 'react';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { MessageSquare, Heart, Share, MoreHorizontal, UserPlus } from 'lucide-react';
import { useImageLoading } from '@/utils/animations';
import { cn } from '@/lib/utils';

// Post data interface
export interface Post {
  id: string;
  user: {
    id: string;
    name: string;
    avatar?: string;
    role?: string;
    isVerified?: boolean;
  };
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  isFollowing: boolean;
}

interface FeedItemProps {
  post: Post;
  onLike: (id: string) => void;
  onFollow: (id: string) => void;
}

export const FeedItem: React.FC<FeedItemProps> = ({ post, onLike, onFollow }) => {
  const [showComments, setShowComments] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded] = useImageLoading(post.image || '');
  
  // Format timestamp
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    });
  };
  
  return (
    <div 
      className="bg-card border border-border rounded-xl overflow-hidden shadow-sm mb-6 transition-shadow duration-300 hover:shadow-md feed-item"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Post header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar 
            src={post.user.avatar} 
            alt={post.user.name} 
            size="md" 
          />
          
          <div>
            <div className="flex items-center">
              <h3 className="font-semibold">
                {post.user.name}
              </h3>
              {post.user.isVerified && (
                <span className="ml-1 inline-flex items-center justify-center w-4 h-4 bg-primary rounded-full">
                  <span className="text-white text-[10px]">✓</span>
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <p className="text-xs text-muted-foreground">
                {post.user.role || 'User'}
              </p>
              <span className="text-xs text-muted-foreground">•</span>
              <p className="text-xs text-muted-foreground">
                {formatTimestamp(post.timestamp)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          {!post.isFollowing && (
            <Button
              variant="outline"
              size="sm"
              className="ml-auto text-xs font-normal py-1 h-8"
              leftIcon={<UserPlus size={14} />}
              onClick={() => onFollow(post.id)}
            >
              Follow
            </Button>
          )}
          
          <button className="p-2 rounded-full hover:bg-muted transition-colors">
            <MoreHorizontal size={18} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      
      {/* Post content */}
      <div className="px-4 pb-3">
        <p className="text-foreground">{post.content}</p>
      </div>
      
      {/* Post image */}
      {post.image && (
        <div className="relative aspect-video w-full">
          <img 
            src={post.image} 
            alt="Post" 
            className={cn(
              "w-full h-full object-cover transition-opacity duration-500",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-muted animate-pulse"></div>
          )}
        </div>
      )}
      
      {/* Post actions */}
      <div className="px-4 py-3 border-t border-border flex items-center justify-between">
        <button 
          className={`flex items-center space-x-1 ${post.isLiked ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
          onClick={() => onLike(post.id)}
        >
          <Heart size={18} className={post.isLiked ? 'fill-primary' : ''} />
          <span className="text-sm">{post.likes}</span>
        </button>
        
        <button 
          className="flex items-center space-x-1 text-muted-foreground hover:text-foreground"
          onClick={() => setShowComments(!showComments)}
        >
          <MessageSquare size={18} />
          <span className="text-sm">{post.comments}</span>
        </button>
        
        <button className="flex items-center space-x-1 text-muted-foreground hover:text-foreground">
          <Share size={18} />
          <span className="text-sm">Share</span>
        </button>
      </div>
      
      {/* Comments section (hidden by default) */}
      {showComments && (
        <div className="px-4 py-3 border-t border-border animate-fade-in">
          <div className="flex items-center space-x-2 mb-4">
            <Avatar 
              src="" 
              alt="Your Name" 
              size="sm" 
            />
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Write a comment..."
                className="w-full bg-muted rounded-full px-4 py-2 outline-none text-sm"
              />
            </div>
          </div>
          
          <div className="text-center text-sm text-muted-foreground py-2">
            No comments yet. Be the first to comment!
          </div>
        </div>
      )}
    </div>
  );
};
