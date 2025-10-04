
import React, { useState } from 'react';
import { Building, Users, Book, FileText, BarChart3, User, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';

// Mock data for principal portal
const DEPARTMENTS = [
  { id: 1, name: 'Mathematics', teachers: 8, students: 215, performance: 86 },
  { id: 2, name: 'Science', teachers: 10, students: 252, performance: 82 },
  { id: 3, name: 'English', teachers: 12, students: 320, performance: 79 },
  { id: 4, name: 'History', teachers: 6, students: 185, performance: 81 },
];

const EVENTS = [
  { id: 1, title: 'Staff Meeting', date: '2023-10-18', time: '9:00 AM', location: 'Conference Room' },
  { id: 2, title: 'Parent-Teacher Conference', date: '2023-10-25', time: '4:00 PM', location: 'Main Hall' },
  { id: 3, title: 'School Board Meeting', date: '2023-11-05', time: '10:00 AM', location: 'Board Room' },
];

export const PrincipalPortal: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="grid sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Building className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">4</h3>
            <p className="text-sm text-muted-foreground">Departments</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">36</h3>
            <p className="text-sm text-muted-foreground">Teachers</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <User className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">972</h3>
            <p className="text-sm text-muted-foreground">Students</p>
          </div>
          
          <div className="p-6 flex flex-col items-center text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
              <Book className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">24</h3>
            <p className="text-sm text-muted-foreground">Classes</p>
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
          variant={activeTab === 'departments' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('departments')}
        >
          Departments
        </Button>
        <Button 
          variant={activeTab === 'teachers' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('teachers')}
        >
          Teachers
        </Button>
        <Button 
          variant={activeTab === 'students' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('students')}
        >
          Students
        </Button>
        <Button 
          variant={activeTab === 'reports' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </Button>
      </div>
      
      {activeTab === 'dashboard' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">School Performance</h3>
              <Button variant="ghost" size="sm">View Report</Button>
            </div>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Average Attendance</p>
                    <div className="flex items-center text-green-500 text-xs">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      <span>+2.5%</span>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold mt-1">91.8%</h4>
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Graduation Rate</p>
                    <div className="flex items-center text-green-500 text-xs">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      <span>+1.2%</span>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold mt-1">94.5%</h4>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-2">Department Performance</h4>
                <div className="space-y-2">
                  {DEPARTMENTS.map(dept => (
                    <div key={dept.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span>{dept.name}</span>
                        <span>{dept.performance}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div 
                          className="bg-primary h-1.5 rounded-full" 
                          style={{ width: `${dept.performance}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Upcoming Events</h3>
              <Button variant="ghost" size="sm">View Calendar</Button>
            </div>
            <div className="space-y-4">
              {EVENTS.map(event => (
                <div key={event.id} className="border border-border rounded-lg p-4">
                  <div className="flex gap-3">
                    <div className="h-14 w-14 rounded-md bg-primary/10 flex flex-col items-center justify-center text-primary">
                      <span className="text-xs font-medium">
                        {new Date(event.date).toLocaleString('default', { month: 'short' }).toUpperCase()}
                      </span>
                      <span className="text-lg font-bold">
                        {new Date(event.date).getDate()}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium">{event.title}</h4>
                      <p className="text-xs text-muted-foreground">{event.time} • {event.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Budget Overview</h3>
              <Button variant="ghost" size="sm">View Details</Button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Annual Budget</p>
                  <h4 className="text-2xl font-bold mt-1">$2.4M</h4>
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Spent YTD</p>
                  <h4 className="text-2xl font-bold mt-1">$1.6M</h4>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium mb-2">Budget Allocation</h4>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Staff Salaries</span>
                      <span>65%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Facilities & Maintenance</span>
                      <span>15%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Educational Materials</span>
                      <span>12%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: '12%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Technology</span>
                      <span>8%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className="bg-primary h-1.5 rounded-full" style={{ width: '8%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Recent Activity</h3>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">
                  1d
                </div>
                <div>
                  <p className="text-sm">New teacher <span className="font-medium">Dr. Sarah Johnson</span> joined the Science department</p>
                  <p className="text-xs text-muted-foreground">Oct 12, 2023 • 9:30 AM</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">
                  2d
                </div>
                <div>
                  <p className="text-sm">Budget report for Q3 2023 has been generated</p>
                  <p className="text-xs text-muted-foreground">Oct 11, 2023 • 2:15 PM</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">
                  3d
                </div>
                <div>
                  <p className="text-sm">Staff meeting scheduled for <span className="font-medium">October 18, 2023</span></p>
                  <p className="text-xs text-muted-foreground">Oct 10, 2023 • 11:45 AM</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">
                  5d
                </div>
                <div>
                  <p className="text-sm">School board approved funding for new science lab equipment</p>
                  <p className="text-xs text-muted-foreground">Oct 8, 2023 • 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {activeTab === 'departments' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-lg">School Departments</h3>
            <Button>Add Department</Button>
          </div>
          
          {DEPARTMENTS.map(dept => (
            <div key={dept.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-primary/10 rounded-md flex items-center justify-center">
                    <Building className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{dept.name} Department</h4>
                    <p className="text-sm text-muted-foreground">
                      {dept.teachers} Teachers • {dept.students} Students
                    </p>
                  </div>
                </div>
                <Button variant="outline">Manage</Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="border border-border rounded p-3">
                  <p className="text-xs text-muted-foreground mb-1">Department Head</p>
                  <p className="text-sm font-medium">Dr. {dept.name === 'Mathematics' ? 'Robert Allen' : 
                                                      dept.name === 'Science' ? 'Maria Rodriguez' :
                                                      dept.name === 'English' ? 'James Wilson' : 'Emily Chen'}</p>
                </div>
                <div className="border border-border rounded p-3">
                  <p className="text-xs text-muted-foreground mb-1">Performance Rating</p>
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${dept.performance}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium whitespace-nowrap">{dept.performance}%</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="border border-border rounded p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Classes</p>
                  <p className="text-sm font-medium">{Math.floor(dept.students / 25)}</p>
                </div>
                <div className="border border-border rounded p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Budget</p>
                  <p className="text-sm font-medium">${(dept.teachers * 10000).toLocaleString()}</p>
                </div>
                <div className="border border-border rounded p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Attendance</p>
                  <p className="text-sm font-medium">{90 + Math.floor(Math.random() * 8)}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {activeTab !== 'dashboard' && activeTab !== 'departments' && (
        <div className="flex items-center justify-center h-64 bg-card border border-border rounded-xl">
          <div className="text-center">
            <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
            <p className="text-muted-foreground">This section is under development</p>
          </div>
        </div>
      )}
    </div>
  );
};
