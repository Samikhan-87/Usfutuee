
import React, { useState } from 'react';
import { Book, Calendar, Clock, FileText, BarChart3, Users, User, Edit, Layers } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// Mock data for teacher portal
const COURSES = [
  { id: 1, name: 'AP Mathematics', grade: '11th Grade', students: 28, nextClass: 'Today, 10:00 AM' },
  { id: 2, name: 'Physics 101', grade: '10th Grade', students: 32, nextClass: 'Tomorrow, 2:00 PM' },
  { id: 3, name: 'English Literature', grade: '9th Grade', students: 30, nextClass: 'Friday, 11:30 AM' },
];

const ASSIGNMENTS = [
  { id: 1, title: 'Math Problem Set 4', course: 'AP Mathematics', dueDate: '2023-10-15', submitted: 18, total: 28 },
  { id: 2, title: 'Physics Lab Report', course: 'Physics 101', dueDate: '2023-10-12', submitted: 25, total: 32 },
  { id: 3, title: 'Essay Analysis', course: 'English Literature', dueDate: '2023-10-20', submitted: 15, total: 30 },
];

const UPCOMING_CLASSES = [
  { id: 1, subject: 'AP Mathematics', time: '10:00 AM - 11:30 AM', room: 'Room 201', date: 'Today' },
  { id: 2, subject: 'Physics 101', time: '1:00 PM - 2:30 PM', room: 'Lab 3', date: 'Today' },
  { id: 3, subject: 'English Literature', time: '11:30 AM - 1:00 PM', room: 'Room 105', date: 'Tomorrow' },
];

const MESSAGES = [
  { id: 1, from: 'Principal Smith', subject: 'Staff Meeting', time: '2 hours ago', read: false },
  { id: 2, from: 'Sarah Johnson (Parent)', subject: 'Re: Academic Progress', time: '5 hours ago', read: true },
  { id: 3, from: 'Department Head', subject: 'Curriculum Update', time: 'Yesterday', read: true },
];

export const TeacherPortal: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleSubmitGrades = () => {
    toast.success("Grades submitted successfully!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="grid sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Book className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">3</h3>
            <p className="text-sm text-muted-foreground">Active Courses</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">90</h3>
            <p className="text-sm text-muted-foreground">Total Students</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">12</h3>
            <p className="text-sm text-muted-foreground">Assignments</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">6</h3>
            <p className="text-sm text-muted-foreground">Classes Today</p>
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 border-b pb-2">
        <Button 
          variant={activeTab === 'dashboard' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </Button>
        <Button 
          variant={activeTab === 'courses' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('courses')}
        >
          My Courses
        </Button>
        <Button 
          variant={activeTab === 'assignments' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('assignments')}
        >
          Assignments
        </Button>
        <Button 
          variant={activeTab === 'schedule' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('schedule')}
        >
          Schedule
        </Button>
      </div>
      
      {activeTab === 'dashboard' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Today's Classes</h3>
              <Button variant="ghost" size="sm">View Full Schedule</Button>
            </div>
            <div className="space-y-4">
              {UPCOMING_CLASSES.slice(0, 3).map(cls => (
                <div key={cls.id} className="flex items-center gap-4 p-3 border border-border rounded-lg">
                  <div className="h-10 w-10 bg-primary/10 rounded-md flex items-center justify-center">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{cls.subject}</h4>
                    <div className="text-xs text-muted-foreground">
                      {cls.room}
                    </div>
                  </div>
                  <div className="text-xs whitespace-nowrap">
                    {cls.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Assignments Status</h3>
              <Button variant="ghost" size="sm">Create New</Button>
            </div>
            <div className="space-y-4">
              {ASSIGNMENTS.map(assignment => (
                <div key={assignment.id} className="flex items-center gap-4 p-3 border border-border rounded-lg">
                  <div className="h-10 w-10 bg-primary/10 rounded-md flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{assignment.title}</h4>
                    <div className="text-xs text-muted-foreground">
                      {assignment.course} • Due: {new Date(assignment.dueDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-xs whitespace-nowrap">
                    <span className="font-medium">{assignment.submitted}/{assignment.total}</span> submitted
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Recent Messages</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              {MESSAGES.map(message => (
                <div key={message.id} className={`p-3 border ${!message.read ? 'bg-primary/5 border-primary/10' : 'border-border'} rounded-lg`}>
                  <div className="flex gap-3 items-start">
                    <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-sm">{message.from}</h4>
                        <span className="text-xs text-muted-foreground">{message.time}</span>
                      </div>
                      <p className="text-xs truncate">{message.subject}</p>
                      {!message.read && <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-primary text-white rounded-full">New</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Quick Actions</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 justify-center">
                <FileText className="h-5 w-5" />
                <span>Grade Assignments</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 justify-center">
                <Edit className="h-5 w-5" />
                <span>Create Assignment</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 justify-center">
                <Layers className="h-5 w-5" />
                <span>Add Course Material</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col gap-2 justify-center">
                <Calendar className="h-5 w-5" />
                <span>Schedule Meeting</span>
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {activeTab === 'courses' && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Active Courses</h3>
          {COURSES.map(course => (
            <div key={course.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-primary/10 rounded-md flex items-center justify-center">
                    <Book className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{course.name}</h4>
                    <p className="text-sm text-muted-foreground">{course.grade} • {course.students} students</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">View Course</Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="border border-border rounded p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Next Class</p>
                  <p className="font-medium">{course.nextClass}</p>
                </div>
                <div className="border border-border rounded p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Recent Attendance</p>
                  <p className="font-medium">{Math.floor(Math.random() * 30) + 70}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {activeTab !== 'dashboard' && activeTab !== 'courses' && (
        <div className="flex items-center justify-center h-64 bg-card border border-border rounded-xl">
          <div className="text-center">
            <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
            <p className="text-muted-foreground">This section is under development</p>
          </div>
        </div>
      )}
      
      <div className="pt-4">
        <Button 
          variant="default" 
          className="flex items-center gap-2"
          onClick={handleSubmitGrades}
        >
          <FileText className="h-4 w-4" />
          Submit Grades
        </Button>
      </div>
    </div>
  );
};

