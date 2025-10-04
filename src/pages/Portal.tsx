
import React from 'react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { useAuth } from '@/context/AuthContext';
import { StudentPortal } from '@/components/portal/StudentPortal';
import { TeacherPortal } from '@/components/portal/TeacherPortal';
import { PrincipalPortal } from '@/components/portal/PrincipalPortal';
import { ParentPortal } from '@/components/portal/ParentPortal';
import { GroupsTab } from '@/components/tabs/GroupsTab';
import { EventsTab } from '@/components/tabs/EventsTab';
import { ChatbotTab } from '@/components/tabs/ChatbotTab';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Home, Users, Calendar, MessageSquare } from 'lucide-react';

const Portal: React.FC = () => {
  const { role } = useParams<{ role?: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  if (!user) {
    return <Navigate to="/login" />;
  }

  // If no specific role portal is requested, redirect to the user's role portal
  if (!role) {
    return <Navigate to={`/portal/${user.role}`} />;
  }
  
  // Check if the role is a tab and not a user role
  const isTabs = ['groups', 'events', 'chat'].includes(role);
  
  const handleTabChange = (value: string) => {
    navigate(`/portal/${value}`);
  };
  
  // If it's a tab, render the tabs interface
  if (isTabs) {
    return (
      <MainLayout>
        <Tabs defaultValue={role} className="w-full">
          <TabsList className="grid grid-cols-4 w-full mb-6">
            <TabsTrigger 
              value="home" 
              onClick={() => navigate(`/portal/${user.role}`)}
            >
              <div className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">Home</span>
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value="groups" 
              onClick={() => navigate("/portal/groups")}
            >
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Groups</span>
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value="events" 
              onClick={() => navigate("/portal/events")}
            >
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">Events</span>
              </div>
            </TabsTrigger>
            <TabsTrigger 
              value="chat" 
              onClick={() => navigate("/portal/chat")}
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                <span className="hidden sm:inline">AI Chat</span>
              </div>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="groups">
            <GroupsTab />
          </TabsContent>
          
          <TabsContent value="events">
            <EventsTab />
          </TabsContent>
          
          <TabsContent value="chat">
            <ChatbotTab />
          </TabsContent>
        </Tabs>
      </MainLayout>
    );
  }

  // Render the appropriate portal based on the role parameter
  return (
    <MainLayout>
      <Tabs defaultValue="home" className="w-full">
        <TabsList className="grid grid-cols-4 w-full mb-6">
          <TabsTrigger value="home">
            <div className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              <span className="hidden sm:inline">Home</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="groups" onClick={() => navigate("/portal/groups")}>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Groups</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="events" onClick={() => navigate("/portal/events")}>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Events</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="chat" onClick={() => navigate("/portal/chat")}>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">AI Chat</span>
            </div>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="home">
          <div className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight">Portal Dashboard</h1>
            <p className="text-muted-foreground">Access your educational resources and information</p>
          </div>

          {role === 'student' && <StudentPortal />}
          {role === 'teacher' && <TeacherPortal />}
          {role === 'principal' && <PrincipalPortal />}
          {role === 'parent' && <ParentPortal />}
          
          {/* If invalid role is provided, redirect to the user's role portal */}
          {!['student', 'teacher', 'principal', 'parent'].includes(role) && (
            <Navigate to={`/portal/${user.role}`} />
          )}
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
};

export default Portal;
