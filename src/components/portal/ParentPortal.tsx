
import React, { useState } from 'react';
import { Users, Book, Calendar, Clock, FileText, Check, Star, User, BarChart3 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';

// Mock data for parent portal
const CHILDREN = [
  { 
    id: 1, 
    name: 'Emma Johnson', 
    grade: 'Grade 8',
    school: 'Springfield Middle School',
    avatar: 'https://randomuser.me/api/portraits/women/22.jpg',
    attendance: '95%',
    performance: 'A'
  },
  { 
    id: 2, 
    name: 'Michael Johnson', 
    grade: 'Grade 11',
    school: 'Springfield High School',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    attendance: '92%',
    performance: 'B+'
  },
];

const SUBJECTS = [
  { id: 1, name: 'Mathematics', grade: 'A-', teacher: 'Ms. Smith', lastAssessment: '92/100', progress: 92 },
  { id: 2, name: 'Science', grade: 'B+', teacher: 'Mr. Williams', lastAssessment: '88/100', progress: 88 },
  { id: 3, name: 'English', grade: 'A', teacher: 'Mrs. Davis', lastAssessment: '95/100', progress: 95 },
  { id: 4, name: 'History', grade: 'B', teacher: 'Dr. Johnson', lastAssessment: '85/100', progress: 85 },
  { id: 5, name: 'Art', grade: 'A+', teacher: 'Ms. Roberts', lastAssessment: '98/100', progress: 98 },
];

const UPCOMING_EVENTS = [
  { id: 1, title: 'Parent-Teacher Conference', date: '2023-10-25', time: '4:00 PM', location: 'Main Hall' },
  { id: 2, title: 'Science Fair', date: '2023-11-10', time: '3:00 PM', location: 'School Gymnasium' },
  { id: 3, title: 'Fall Concert', date: '2023-11-18', time: '6:00 PM', location: 'Auditorium' },
];

export const ParentPortal: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedChild, setSelectedChild] = useState(CHILDREN[0].id);
  
  const selectedChildData = CHILDREN.find(child => child.id === selectedChild);

  return (
    <div className="space-y-6">
      {/* Child Selector */}
      <div className="bg-card border border-border rounded-xl p-4">
        <p className="text-sm font-medium mb-3">Select Child</p>
        <div className="flex flex-wrap gap-3">
          {CHILDREN.map(child => (
            <button
              key={child.id}
              className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                selectedChild === child.id 
                  ? 'bg-primary/10 border border-primary' 
                  : 'bg-background border border-border hover:border-primary/50'
              }`}
              onClick={() => setSelectedChild(child.id)}
            >
              <img 
                src={child.avatar} 
                alt={child.name} 
                className="h-10 w-10 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-medium">{child.name}</p>
                <p className="text-xs text-muted-foreground">{child.grade} • {child.school}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      
      {selectedChildData && (
        <>
          <div className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="grid sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
              <div className="p-6 flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Book className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">5</h3>
                <p className="text-sm text-muted-foreground">Subjects</p>
              </div>
              
              <div className="p-6 flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{selectedChildData.performance}</h3>
                <p className="text-sm text-muted-foreground">Average Grade</p>
              </div>
              
              <div className="p-6 flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Check className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{selectedChildData.attendance}</h3>
                <p className="text-sm text-muted-foreground">Attendance</p>
              </div>
              
              <div className="p-6 flex flex-col items-center text-center">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">3</h3>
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
              variant={activeTab === 'academic' ? 'default' : 'ghost'} 
              onClick={() => setActiveTab('academic')}
            >
              Academic Performance
            </Button>
            <Button 
              variant={activeTab === 'attendance' ? 'default' : 'ghost'} 
              onClick={() => setActiveTab('attendance')}
            >
              Attendance
            </Button>
            <Button 
              variant={activeTab === 'behavior' ? 'default' : 'ghost'} 
              onClick={() => setActiveTab('behavior')}
            >
              Behavior
            </Button>
          </div>
          
          {activeTab === 'dashboard' && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Academic Overview</h3>
                  <Button variant="ghost" size="sm">View Report</Button>
                </div>
                <div className="space-y-4">
                  {SUBJECTS.slice(0, 3).map(subject => (
                    <div key={subject.id} className="flex items-center gap-4 p-3 border border-border rounded-lg">
                      <div className="h-10 w-10 bg-primary/10 rounded-md flex items-center justify-center">
                        <Book className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{subject.name}</h4>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <span>Teacher: {subject.teacher}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="font-medium">{subject.grade}</span>
                        <span className="text-xs text-muted-foreground">Last: {subject.lastAssessment}</span>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full">View All Subjects</Button>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Upcoming Events</h3>
                  <Button variant="ghost" size="sm">View Calendar</Button>
                </div>
                <div className="space-y-4">
                  {UPCOMING_EVENTS.map(event => (
                    <div key={event.id} className="border border-border rounded-lg p-3">
                      <div className="flex gap-3">
                        <div className="h-12 w-12 rounded-md bg-primary/10 flex flex-col items-center justify-center text-primary">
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
                  <h3 className="text-lg font-semibold">Attendance Summary</h3>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted p-4 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Present Days</p>
                      <h4 className="text-2xl font-bold mt-1">48</h4>
                    </div>
                    
                    <div className="bg-muted p-4 rounded-lg text-center">
                      <p className="text-sm text-muted-foreground">Absent Days</p>
                      <h4 className="text-2xl font-bold mt-1">2</h4>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Attendance Rate</span>
                      <span>{selectedChildData.attendance}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: selectedChildData.attendance }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="border border-border rounded-lg p-3">
                    <p className="text-sm font-medium">Recent Absences</p>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li className="flex justify-between">
                        <span className="text-muted-foreground">September 28, 2023</span>
                        <span>Excused - Doctor's Appointment</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-muted-foreground">October 5, 2023</span>
                        <span>Excused - Family Emergency</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Teacher Communication</h3>
                  <Button variant="outline" size="sm">Message Teacher</Button>
                </div>
                
                <div className="space-y-4">
                  <div className="border border-border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Ms. Smith (Mathematics)</h4>
                        <p className="text-xs text-muted-foreground">October 8, 2023</p>
                      </div>
                    </div>
                    <p className="text-sm">
                      Emma has been doing excellent work in class. Her last quiz score was one of the top in the class. 
                      Please encourage her to continue participating actively in group discussions.
                    </p>
                  </div>
                  
                  <div className="border border-border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">Mrs. Davis (English)</h4>
                        <p className="text-xs text-muted-foreground">October 5, 2023</p>
                      </div>
                    </div>
                    <p className="text-sm">
                      I wanted to let you know that Emma's essay on "The Great Gatsby" was exceptional. 
                      Her analysis showed deep understanding of the themes and characters.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'academic' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Academic Performance</h3>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <h4 className="text-lg font-medium mb-4">Subject Performance</h4>
                <div className="space-y-6">
                  {SUBJECTS.map(subject => (
                    <div key={subject.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 bg-primary/10 rounded-md flex items-center justify-center">
                            <Book className="h-4 w-4 text-primary" />
                          </div>
                          <span className="font-medium">{subject.name}</span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          subject.grade.startsWith('A') ? 'bg-green-100 text-green-800' :
                          subject.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {subject.grade}
                        </span>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span>Progress</span>
                          <span>Last Assessment: {subject.lastAssessment}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${subject.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {activeTab !== 'dashboard' && activeTab !== 'academic' && (
            <div className="flex items-center justify-center h-64 bg-card border border-border rounded-xl">
              <div className="text-center">
                <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
                <p className="text-muted-foreground">This section is under development</p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
