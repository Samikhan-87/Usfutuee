
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { Image, Video, Smile, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export const CreatePost: React.FC = () => {
  const { user } = useAuth();
  const [postText, setPostText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Handle focus on textarea
  const handleFocus = () => {
    setIsExpanded(true);
  };
  
  // Handle post submission
  const handleSubmit = () => {
    if (!postText.trim()) {
      toast.error('Please write something before posting');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Post created successfully!');
      setPostText('');
      setIsExpanded(false);
      setIsSubmitting(false);
      
      // Refresh feed (would be handled by state management in a real app)
      window.location.reload();
    }, 1000);
  };
  
  // Handle cancel post
  const handleCancel = () => {
    setPostText('');
    setIsExpanded(false);
  };
  
  return (
    <div className="bg-card border border-border rounded-xl p-4 mb-6 shadow-sm animate-fade-in">
      <div className="flex space-x-3">
        <Avatar 
          src={user?.avatar} 
          alt={user?.name || 'User'} 
          size="md" 
        />
        
        <div className="flex-1">
          <div 
            className={`bg-muted rounded-lg overflow-hidden transition-all duration-300 ${isExpanded ? 'border border-border' : ''}`}
          >
            <textarea
              placeholder={`What's on your mind, ${user?.name?.split(' ')[0]}?`}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              onFocus={handleFocus}
              className="w-full bg-transparent p-3 outline-none resize-none text-foreground placeholder:text-muted-foreground"
              rows={isExpanded ? 4 : 1}
            />
            
            {isExpanded && (
              <div className="p-3 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <button className="p-2 rounded-full hover:bg-background/80 transition-colors">
                      <Image size={18} className="text-primary" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-background/80 transition-colors">
                      <Video size={18} className="text-primary" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-background/80 transition-colors">
                      <Smile size={18} className="text-primary" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-background/80 transition-colors">
                      <MapPin size={18} className="text-primary" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {isExpanded && (
            <div className="flex justify-end space-x-2 mt-3 animate-fade-in">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                size="sm" 
                onClick={handleSubmit}
                loading={isSubmitting}
              >
                Post
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
