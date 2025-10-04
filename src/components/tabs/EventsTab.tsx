
import React, { useState } from 'react';
import { Calendar, Search, MapPin, Clock, ChevronRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

// Mock data for events
const EVENTS = [
  {
    id: 1,
    title: 'Science Fair 2023',
    description: 'Annual science fair showcasing student projects from all grade levels.',
    date: '2023-11-15',
    time: '9:00 AM - 4:00 PM',
    location: 'Main Auditorium',
    image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    organizer: 'Science Department',
    category: 'Academic',
    status: 'upcoming'
  },
  {
    id: 2,
    title: 'Basketball Championship Finals',
    description: 'The final match of the inter-school basketball championship.',
    date: '2023-11-20',
    time: '2:00 PM - 4:00 PM',
    location: 'School Gymnasium',
    image: 'https://images.unsplash.com/photo-1574974408683-29ae75b578fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1025&q=80',
    organizer: 'Athletics Department',
    category: 'Sports',
    status: 'upcoming'
  },
  {
    id: 3,
    title: 'Annual Music Concert',
    description: 'A showcase of musical talent featuring performances from students of all grades.',
    date: '2023-12-05',
    time: '6:00 PM - 8:30 PM',
    location: 'Performing Arts Center',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    organizer: 'Music Department',
    category: 'Arts',
    status: 'upcoming'
  },
  {
    id: 4,
    title: 'Parent-Teacher Conference',
    description: 'Semester-end meeting to discuss student progress and performance.',
    date: '2023-12-10',
    time: '1:00 PM - 6:00 PM',
    location: 'Various Classrooms',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    organizer: 'Administration',
    category: 'Meeting',
    status: 'upcoming'
  }
];

// Past events
const PAST_EVENTS = [
  {
    id: 5,
    title: 'Math Olympiad',
    description: 'Regional mathematics competition for high school students.',
    date: '2023-10-05',
    time: '9:00 AM - 12:00 PM',
    location: 'Main Hall',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    organizer: 'Mathematics Department',
    category: 'Academic',
    status: 'past'
  },
  {
    id: 6,
    title: 'Literary Festival',
    description: 'A celebration of literature with book readings, discussions, and workshops.',
    date: '2023-09-15',
    time: '10:00 AM - 4:00 PM',
    location: 'School Library',
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    organizer: 'English Department',
    category: 'Academic',
    status: 'past'
  }
];

export const EventsTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Events</h1>
          <p className="text-muted-foreground">Discover upcoming educational and extracurricular activities</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Calendar View
          </Button>
          <Button className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>
      </div>
      
      <div className="relative">
        <Input
          placeholder="Search events by name, location, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-10"
        />
        <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      </div>
      
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid grid-cols-2 w-full mb-4">
          <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
          <TabsTrigger value="past">Past Events</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upcoming" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {EVENTS.map(event => (
              <div key={event.id} className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="h-48 w-full overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-xl">{event.title}</h3>
                    <span className="ml-2 text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                      {event.category}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{new Date(event.date).toLocaleDateString()} • {event.time}</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{event.location}</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <div className="h-4 w-4 mr-2 text-muted-foreground">🏫</div>
                      <span>Organized by: {event.organizer}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="default" className="flex-1">Register</Button>
                    <Button variant="outline" className="flex items-center gap-1">
                      Details
                      <ChevronRight className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="past" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {PAST_EVENTS.map(event => (
              <div key={event.id} className="bg-card border border-border rounded-xl overflow-hidden filter grayscale-[30%]">
                <div className="h-48 w-full overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-xl">{event.title}</h3>
                    <span className="ml-2 text-xs px-2 py-1 bg-muted text-muted-foreground rounded-full">
                      {event.category}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{new Date(event.date).toLocaleDateString()} • {event.time}</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{event.location}</span>
                    </div>
                    
                    <div className="flex items-center text-sm">
                      <div className="h-4 w-4 mr-2 text-muted-foreground">🏫</div>
                      <span>Organized by: {event.organizer}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">View Gallery</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
