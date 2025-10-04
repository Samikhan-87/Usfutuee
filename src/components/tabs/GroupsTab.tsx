
import React, { useState } from 'react';
import { Users, Search, Plus, Settings, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

// Mock data for groups
const GROUPS = [
  { 
    id: 1, 
    name: 'Mathematics Study Group', 
    members: 28, 
    privacy: 'private',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
  },
  { 
    id: 2, 
    name: 'Science Club', 
    members: 45, 
    privacy: 'public',
    image: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80'
  },
  { 
    id: 3, 
    name: 'Basketball Team', 
    members: 15, 
    privacy: 'private',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1090&q=80'
  },
  { 
    id: 4, 
    name: 'Art & Photography', 
    members: 32, 
    privacy: 'public',
    image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  }
];

// Mock group suggestions
const GROUP_SUGGESTIONS = [
  { 
    id: 5, 
    name: 'Coding Club', 
    members: 37, 
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1561883088-039e53143d73?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  },
  { 
    id: 6, 
    name: 'Literature Circle', 
    members: 24, 
    category: 'Arts & Literature',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  },
  { 
    id: 7, 
    name: 'Environmental Club', 
    members: 41, 
    category: 'Science',
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  }
];

// Mock group posts
const GROUP_POSTS = [
  {
    id: 1,
    groupId: 1,
    author: 'Jane Smith',
    content: 'Just uploaded the study materials for tomorrow\'s session. Don\'t forget to review chapters 4-6!',
    timestamp: '2023-10-15T14:30:00Z',
    likes: 8,
    comments: 3
  },
  {
    id: 2,
    groupId: 2,
    author: 'Dr. Lewis',
    content: 'The science fair project submissions are due next Friday. Looking forward to seeing everyone\'s innovative ideas!',
    timestamp: '2023-10-14T10:15:00Z',
    likes: 15,
    comments: 7
  }
];

export const GroupsTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Groups</h1>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Create Group
        </Button>
      </div>
      
      <p className="text-muted-foreground">Connect with others, share ideas, and collaborate in educational groups</p>
      
      <Tabs defaultValue="posts" className="w-full">
        <TabsList className="grid grid-cols-3 w-full mb-4">
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="yourGroups">Your Groups</TabsTrigger>
          <TabsTrigger value="discover">Discover</TabsTrigger>
        </TabsList>
        
        <TabsContent value="posts" className="space-y-6">
          <div className="relative">
            <Input
              placeholder="Search in your groups..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          
          <div className="space-y-4">
            {GROUP_POSTS.map(post => (
              <div key={post.id} className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{post.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(post.timestamp).toLocaleString()} • 
                      {GROUPS.find(g => g.id === post.groupId)?.name}
                    </p>
                  </div>
                </div>
                
                <p className="mb-4">{post.content}</p>
                
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{post.likes} likes • {post.comments} comments</span>
                  <div className="flex gap-4">
                    <button className="hover:text-foreground">Like</button>
                    <button className="hover:text-foreground">Comment</button>
                    <button className="hover:text-foreground">Share</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="yourGroups" className="space-y-6">
          <div className="relative">
            <Input
              placeholder="Search your groups..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            {GROUPS.map(group => (
              <div key={group.id} className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="h-32 w-full overflow-hidden">
                  <img 
                    src={group.image} 
                    alt={group.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{group.name}</h3>
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {group.privacy}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {group.members} members
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex-1">View</Button>
                    <Button variant="ghost" size="sm" className="px-2">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="discover" className="space-y-6">
          <div className="relative">
            <Input
              placeholder="Discover new groups..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Suggested for You</h2>
            
            {GROUP_SUGGESTIONS.map(group => (
              <div key={group.id} className="flex justify-between items-center p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center">
                  <div className="h-12 w-12 rounded-md overflow-hidden mr-3">
                    <img 
                      src={group.image} 
                      alt={group.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div>
                    <h3 className="font-medium">{group.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {group.members} members • {group.category}
                    </p>
                  </div>
                </div>
                
                <Button size="sm" className="flex items-center gap-1">
                  Join <ChevronRight className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
          
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Browse by Category</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['Science', 'Mathematics', 'Arts', 'Sports', 'Technology', 'Languages', 'Music', 'Literature'].map((category, index) => (
                <div key={index} className="p-4 bg-card border border-border rounded-lg text-center hover:border-primary cursor-pointer transition-colors">
                  <p className="font-medium">{category}</p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
