
import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { FeedItem, Post } from '@/components/feed/FeedItem';
import { useAuth } from '@/context/AuthContext';
import { PortalAccess } from '@/components/portal/PortalAccess';

// Mock profile posts
const MOCK_PROFILE_POSTS: Post[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'John Student',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80',
      role: 'Student'
    },
    content: 'Just submitted my science project on renewable energy! Really excited to present it at the Science Fair next week.',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
    timestamp: '2023-07-18T14:30:00Z',
    likes: 24,
    comments: 5,
    isLiked: false,
    isFollowing: true
  },
  {
    id: '2',
    user: {
      id: '1',
      name: 'John Student',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80',
      role: 'Student'
    },
    content: 'Our basketball team won the regional championship! So proud to be part of this amazing group.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1090&q=80',
    timestamp: '2023-07-10T18:45:00Z',
    likes: 56,
    comments: 12,
    isLiked: true,
    isFollowing: true
  }
];

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('posts');
  const [posts, setPosts] = useState<Post[]>(MOCK_PROFILE_POSTS);
  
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
  
  // Handle follow action (no-op since it's your own profile)
  const handleFollow = () => {};
  
  return (
    <MainLayout>
      {user && (
        <>
          <ProfileHeader
            user={user}
            isOwnProfile={true}
            activeTab={activeTab}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main content area */}
            <div className="lg:col-span-2">
              {activeTab === 'posts' && (
                <div className="space-y-6 animate-fade-in">
                  {posts.map(post => (
                    <FeedItem 
                      key={post.id} 
                      post={post} 
                      onLike={handleLike} 
                      onFollow={handleFollow} 
                    />
                  ))}
                </div>
              )}
              
              {activeTab === 'about' && (
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-fade-in">
                  <h2 className="text-xl font-semibold mb-4">About</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2">Bio</h3>
                      <p>Student at Springfield High School. Passionate about science, basketball, and technology.</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2">Education</h3>
                      <div className="space-y-3">
                        <div className="flex items-start">
                          <div className="h-10 w-10 rounded-md overflow-hidden mr-3">
                            <img 
                              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80" 
                              alt="Springfield High School" 
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium">Springfield High School</p>
                            <p className="text-sm text-muted-foreground">2020 - Present</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2">Interests</h3>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Science</span>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Basketball</span>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Technology</span>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Reading</span>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Music</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'followers' && (
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-fade-in">
                  <h2 className="text-xl font-semibold mb-4">Followers</h2>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <img
                            src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i + 20}.jpg`}
                            alt="Follower"
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-medium">User {i}</p>
                            <p className="text-xs text-muted-foreground">
                              {i % 2 === 0 ? 'Student' : 'Teacher'}
                            </p>
                          </div>
                        </div>
                        
                        <button className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                          {i % 3 === 0 ? 'Follow Back' : 'Following'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeTab === 'portal' && (
                <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-fade-in">
                  <h2 className="text-xl font-semibold mb-4">Portal Dashboard</h2>
                  <p className="text-muted-foreground mb-6">
                    Access your institutional portals and manage your academic resources.
                  </p>
                  
                  <PortalAccess />
                </div>
              )}
            </div>
            
            {/* Right sidebar */}
            <div className="hidden lg:block space-y-6">
              {/* Info card */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Achievements</h2>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary text-lg">🏆</span>
                    </div>
                    <div>
                      <p className="font-medium">Science Fair Winner</p>
                      <p className="text-xs text-muted-foreground">2023</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary text-lg">🏀</span>
                    </div>
                    <div>
                      <p className="font-medium">Basketball Team Captain</p>
                      <p className="text-xs text-muted-foreground">2022 - Present</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary text-lg">📚</span>
                    </div>
                    <div>
                      <p className="font-medium">Honor Roll Student</p>
                      <p className="text-xs text-muted-foreground">3 Consecutive Years</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Quick links */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Quick Access</h2>
                <div className="space-y-2">
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm">
                    📝 Class Schedule
                  </button>
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm">
                    📊 Grade Reports
                  </button>
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm">
                    📆 Upcoming Assignments
                  </button>
                  <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm">
                    💰 Fee Payments
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </MainLayout>
  );
};

export default Profile;
