
import { useNavigate } from 'react-router-dom';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  withText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', withText = true }) => {
  const navigate = useNavigate();
  
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  };
  
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };
  
  return (
    <div 
      className="flex items-center gap-2 cursor-pointer" 
      onClick={() => navigate('/')}
    >
      <div className={`relative ${sizeClasses[size]}`}>
        <div className="absolute inset-0 bg-primary rounded-lg rotate-45 opacity-80"></div>
        <div className="absolute inset-0 bg-primary/70 rounded-lg -rotate-45 scale-75"></div>
        <div className="absolute inset-0 flex items-center justify-center text-white font-semibold">
          EC
        </div>
      </div>
      
      {withText && (
        <h1 className={`font-semibold ${textSizes[size]} bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80`}>
          EduConnect
        </h1>
      )}
    </div>
  );
};
