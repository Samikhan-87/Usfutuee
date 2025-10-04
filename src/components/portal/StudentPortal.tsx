
import React, { useState } from 'react';
import { Book, Calendar, Clock, FileText, BarChart3, CreditCard, GraduationCap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// Mock data for student portal
const COURSES = [
  { id: 1, name: 'Mathematics', progress: 68, instructor: 'Dr. Smith', nextClass: 'Tomorrow, 10:00 AM' },
  { id: 2, name: 'Physics', progress: 45, instructor: 'Prof. Johnson', nextClass: 'Today, 2:00 PM' },
  { id: 3, name: 'English Literature', progress: 92, instructor: 'Ms. Williams', nextClass: 'Friday, 11:30 AM' },
  { id: 4, name: 'Computer Science', progress: 75, instructor: 'Mr. Brown', nextClass: 'Thursday, 9:00 AM' },
];

const ASSIGNMENTS = [
  { id: 1, title: 'Math Problem Set 4', course: 'Mathematics', dueDate: '2023-10-15', status: 'pending' },
  { id: 2, title: 'Physics Lab Report', course: 'Physics', dueDate: '2023-10-12', status: 'pending' },
  { id: 3, title: 'Essay on Shakespeare', course: 'English Literature', dueDate: '2023-10-20', status: 'completed' },
];

export const StudentPortal: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  const handlePayFees = () => {
    toast.info("Redirecting to payment gateway...");
    setTimeout(() => {
      navigate('/portal/fees');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="grid sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Book className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">4</h3>
            <p className="text-sm text-muted-foreground">Enrolled Courses</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">3</h3>
            <p className="text-sm text-muted-foreground">Pending Assignments</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">85%</h3>
            <p className="text-sm text-muted-foreground">Average Grade</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">12</h3>
            <p className="text-sm text-muted-foreground">Upcoming Events</p>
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
          variant={activeTab === 'timetable' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('timetable')}
        >
          Timetable
        </Button>
      </div>
      
      {activeTab === 'dashboard' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Current Courses</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {COURSES.slice(0, 3).map(course => (
                <div key={course.id} className="flex items-center gap-4 p-3 border border-border rounded-lg">
                  <div className="h-10 w-10 bg-primary/10 rounded-md flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{course.name}</h4>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <span>{course.instructor}</span>
                      <span className="mx-2">•</span>
                      <span>{course.progress}% completed</span>
                    </div>
                  </div>
                  <div className="flex items-center text-xs whitespace-nowrap">
                    <Clock className="h-3 w-3 mr-1" />
                    {course.nextClass}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Upcoming Assignments</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {ASSIGNMENTS.filter(a => a.status === 'pending').map(assignment => (
                <div key={assignment.id} className="flex items-center gap-4 p-3 border border-border rounded-lg">
                  <div className="h-10 w-10 bg-primary/10 rounded-md flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{assignment.title}</h4>
                    <div className="text-xs text-muted-foreground">
                      {assignment.course}
                    </div>
                  </div>
                  <div className="text-xs whitespace-nowrap">
                    Due: {new Date(assignment.dueDate).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Fee Status</h3>
              <span className="text-xs bg-yellow-500/10 text-yellow-600 px-2 py-1 rounded font-medium">Due in 5 days</span>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Current Semester Fee</span>
                <span className="font-medium">$2,500.00</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-muted-foreground">Payment Status</span>
                <span className="text-yellow-600 font-medium">Pending</span>
              </div>
              <Button 
                className="w-full flex items-center justify-center gap-2" 
                onClick={handlePayFees}
              >
                <CreditCard className="h-4 w-4" />
                Pay Fees Now
              </Button>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Upcoming Events</h3>
              <Button variant="ghost" size="sm">View Calendar</Button>
            </div>
            <div className="space-y-3">
              <div className="border border-border rounded-lg p-3">
                <div className="flex gap-3">
                  <div className="h-12 w-12 rounded-md bg-primary/10 flex flex-col items-center justify-center text-primary">
                    <span className="text-xs font-medium">OCT</span>
                    <span className="text-lg font-bold">15</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Science Fair</h4>
                    <p className="text-xs text-muted-foreground">Main Auditorium • 9:00 AM</p>
                  </div>
                </div>
              </div>
              
              <div className="border border-border rounded-lg p-3">
                <div className="flex gap-3">
                  <div className="h-12 w-12 rounded-md bg-primary/10 flex flex-col items-center justify-center text-primary">
                    <span className="text-xs font-medium">OCT</span>
                    <span className="text-lg font-bold">18</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Math Competition</h4>
                    <p className="text-xs text-muted-foreground">Room 101 • 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {activeTab === 'courses' && (
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Enrolled Courses</h3>
          {COURSES.map(course => (
            <div key={course.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-primary/10 rounded-md flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{course.name}</h4>
                    <p className="text-sm text-muted-foreground">Instructor: {course.instructor}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">View Details</Button>
              </div>
              
              <div className="mt-2">
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span className="font-medium">{course.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="border border-border rounded p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Next Class</p>
                  <p className="font-medium">{course.nextClass}</p>
                </div>
                <div className="border border-border rounded p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Assignments</p>
                  <p className="font-medium">3 Pending</p>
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
          onClick={handlePayFees}
        >
          <CreditCard className="h-4 w-4" />
          Pay Fees
        </Button>
      </div>
    </div>
  );
};
