
import React, { useState } from 'react';
import { useImageLoading } from '@/utils/animations';

interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away' | 'busy' | null;
  className?: string;
  onClick?: () => void;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'md',
  status = null,
  className = '',
  onClick
}) => {
  const [isLoaded, imageSrc] = useImageLoading(src || '');
  const [error, setError] = useState(false);
  
  // Size classes for avatar
  const sizeClasses = {
    xs: 'h-8 w-8',
    sm: 'h-10 w-10',
    md: 'h-12 w-12',
    lg: 'h-16 w-16',
    xl: 'h-24 w-24'
  };
  
  // Status indicator size
  const statusSizes = {
    xs: 'h-2 w-2',
    sm: 'h-2.5 w-2.5',
    md: 'h-3 w-3',
    lg: 'h-4 w-4',
    xl: 'h-5 w-5'
  };
  
  // Status colors
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500'
  };
  
  // Get initials from name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };
  
  return (
    <div 
      className={`relative shrink-0 ${sizeClasses[size]} rounded-full overflow-hidden ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {src && !error ? (
        <img 
          src={imageSrc} 
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-500 ${isLoaded ? '' : 'blur-sm'}`}
          onError={() => setError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-medium">
          {getInitials(alt)}
        </div>
      )}
      
      {status && (
        <div className={`absolute bottom-0 right-0 ${statusSizes[size]} ${statusColors[status]} rounded-full ring-2 ring-background`}></div>
      )}
    </div>
  );
};
