
import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { StorySection } from '@/components/feed/StorySection';
import { CreatePost } from '@/components/feed/CreatePost';
import { FeedItem, Post } from '@/components/feed/FeedItem';
import { PortalAccess } from '@/components/portal/PortalAccess';
import { cn } from '@/lib/utils';

// Mock posts data
const MOCK_POSTS: Post[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Springfield High School',
      avatar: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80',
      role: 'School',
      isVerified: true
    },
    content: 'Registration for the Science Fair is now open! Join us for this exciting event and showcase your scientific talent. Prizes include scholarships and tech gadgets.',
    image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
    timestamp: '2023-07-15T10:30:00Z',
    likes: 56,
    comments: 12,
    isLiked: false,
    isFollowing: false
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Math Department',
      avatar: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      role: 'Department',
      isVerified: true
    },
    content: 'Congratulations to our Math Olympiad team for winning the state championship! Special mentions to David Chen and Sarah Williams for their perfect scores.',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    timestamp: '2023-07-14T15:45:00Z',
    likes: 89,
    comments: 24,
    isLiked: true,
    isFollowing: true
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Jane Peterson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
      role: 'English Teacher',
      isVerified: false
    },
    content: 'Reminder: Book report submissions for "To Kill a Mockingbird" are due this Friday. Remember to include your analysis of the major themes and character development.',
    timestamp: '2023-07-13T09:15:00Z',
    likes: 32,
    comments: 8,
    isLiked: false,
    isFollowing: true
  },
  {
    id: '4',
    user: {
      id: '4',
      name: 'Sports Club',
      avatar: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1090&q=80',
      role: 'Club',
      isVerified: true
    },
    content: 'Basketball tryouts are next week! Open to all students. Come show us your skills and join our championship-winning team.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1090&q=80',
    timestamp: '2023-07-12T16:20:00Z',
    likes: 75,
    comments: 18,
    isLiked: false,
    isFollowing: false
  }
];

const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Simulate fetching posts
  useEffect(() => {
    // Simulate API delay
    const timer = setTimeout(() => {
      setPosts(MOCK_POSTS);
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Handle like action
  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likes: isLiked ? post.likes + 1 : post.likes - 1
        };
      }
      return post;
    }));
  };
  
  // Handle follow action
  const handleFollow = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isFollowing: true
        };
      }
      return post;
    }));
  };
  
  return (
    <MainLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main feed */}
        <div className="lg:col-span-2 space-y-6">
          <StorySection />
          <CreatePost />
          
          {/* Posts */}
          <div className="space-y-6">
            {isLoading ? (
              // Loading skeletons
              Array(3).fill(null).map((_, index) => (
                <div key={index} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm animate-pulse">
                  <div className="p-4 flex items-center space-x-3">
                    <div className="rounded-full bg-muted h-12 w-12"></div>
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-muted rounded w-1/3"></div>
                      <div className="h-3 bg-muted rounded w-1/4"></div>
                    </div>
                  </div>
                  <div className="px-4 pb-3">
                    <div className="h-4 bg-muted rounded w-full mb-2"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </div>
                  <div className="h-48 bg-muted w-full"></div>
                  <div className="px-4 py-3 border-t border-border flex items-center justify-between">
                    <div className="h-6 bg-muted rounded w-16"></div>
                    <div className="h-6 bg-muted rounded w-16"></div>
                    <div className="h-6 bg-muted rounded w-16"></div>
                  </div>
                </div>
              ))
            ) : (
              posts.map((post, index) => (
                <FeedItem 
                  key={post.id} 
                  post={post} 
                  onLike={handleLike} 
                  onFollow={handleFollow} 
                />
              ))
            )}
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="hidden lg:block space-y-6">
          <PortalAccess />
          
          {/* Upcoming events */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 text-primary px-2 py-1 rounded text-center min-w-[45px]">
                  <div className="text-xs font-medium">AUG</div>
                  <div className="text-lg font-bold">15</div>
                </div>
                <div>
                  <h3 className="font-medium">Science Fair</h3>
                  <p className="text-sm text-muted-foreground">Main Auditorium • 9:00 AM</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 text-primary px-2 py-1 rounded text-center min-w-[45px]">
                  <div className="text-xs font-medium">AUG</div>
                  <div className="text-lg font-bold">22</div>
                </div>
                <div>
                  <h3 className="font-medium">Basketball Tournament</h3>
                  <p className="text-sm text-muted-foreground">Sports Complex • 2:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 text-primary px-2 py-1 rounded text-center min-w-[45px]">
                  <div className="text-xs font-medium">SEP</div>
                  <div className="text-lg font-bold">5</div>
                </div>
                <div>
                  <h3 className="font-medium">Parent-Teacher Meeting</h3>
                  <p className="text-sm text-muted-foreground">Conference Hall • 6:00 PM</p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-4 text-sm text-primary hover:underline">
              View all events
            </button>
          </div>
          
          {/* Suggested groups */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Suggested Groups</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-md overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80" 
                      alt="Debate Club" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">Debate Club</h3>
                    <p className="text-xs text-muted-foreground">356 members</p>
                  </div>
                </div>
                <button className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                  Join
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-md overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                      alt="Coding Club" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">Coding Club</h3>
                    <p className="text-xs text-muted-foreground">218 members</p>
                  </div>
                </div>
                <button className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                  Join
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-md overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1588075592446-265bad68ba70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80" 
                      alt="Art Society" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">Art Society</h3>
                    <p className="text-xs text-muted-foreground">189 members</p>
                  </div>
                </div>
                <button className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                  Join
                </button>
              </div>
            </div>
            
            <button className="w-full mt-4 text-sm text-primary hover:underline">
              Discover more groups
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;
