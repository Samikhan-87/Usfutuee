
import React, { useRef, useState } from 'react';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useImageLoading } from '@/utils/animations';

// Story data interface
interface Story {
  id: string;
  user: {
    id: string;
    name: string;
    avatar?: string;
  };
  image: string;
  viewed: boolean;
}

// Mock stories data
const MOCK_STORIES: Story[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Your Story',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80'
    },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    viewed: false
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Science Club',
      avatar: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    },
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    viewed: false
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Math Department',
      avatar: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    },
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    viewed: true
  },
  {
    id: '4',
    user: {
      id: '4',
      name: 'Sports Club',
      avatar: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1090&q=80'
    },
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    viewed: true
  },
  {
    id: '5',
    user: {
      id: '5',
      name: 'Drama Club',
      avatar: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80'
    },
    image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80',
    viewed: false
  },
  {
    id: '6',
    user: {
      id: '6',
      name: 'Tech Society',
      avatar: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    },
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    viewed: true
  }
];

export const StorySection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  
  // Handle scroll
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };
  
  // Scroll left/right
  const scrollTo = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  
  // Story item component
  const StoryItem: React.FC<{ story: Story, isFirst?: boolean }> = ({ story, isFirst }) => {
    const [imageLoaded] = useImageLoading(story.image);
    
    return (
      <div className="min-w-[120px] w-28 space-y-2 cursor-pointer story-hover">
        <div className="relative h-40 rounded-xl overflow-hidden">
          {/* Story image with gradient overlay */}
          <div 
            className={`absolute inset-0 transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url(${story.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          
          {/* User avatar */}
          <div className={`absolute top-3 left-1/2 transform -translate-x-1/2 ${isFirst ? '' : 'ring-2 ring-primary rounded-full'}`}>
            {isFirst ? (
              <div className="relative">
                <Avatar src={story.user.avatar} alt={story.user.name} size="md" />
                <button className="absolute -bottom-1 -right-1 bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center">
                  <Plus size={14} />
                </button>
              </div>
            ) : (
              <div className={`p-0.5 rounded-full ${story.viewed ? 'bg-muted-foreground' : 'bg-primary'}`}>
                <Avatar src={story.user.avatar} alt={story.user.name} size="md" />
              </div>
            )}
          </div>
          
          {/* Story name */}
          <div className="absolute bottom-3 left-0 right-0 text-center">
            <p className="text-white text-xs font-medium px-2 truncate">
              {story.user.name}
            </p>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="relative mb-6">
      {/* Scroll buttons */}
      {showLeftArrow && (
        <Button
          size="sm"
          variant="ghost"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/70 backdrop-blur-sm p-0 border border-border"
          onClick={() => scrollTo('left')}
        >
          <ChevronLeft size={20} />
        </Button>
      )}
      
      {showRightArrow && (
        <Button
          size="sm"
          variant="ghost"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-background/70 backdrop-blur-sm p-0 border border-border"
          onClick={() => scrollTo('right')}
        >
          <ChevronRight size={20} />
        </Button>
      )}
      
      {/* Stories container */}
      <div 
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-x-auto pb-2 px-1 scrollbar-hide"
        onScroll={handleScroll}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {MOCK_STORIES.map((story, index) => (
          <StoryItem 
            key={story.id} 
            story={story} 
            isFirst={index === 0} 
          />
        ))}
      </div>
    </div>
  );
};
