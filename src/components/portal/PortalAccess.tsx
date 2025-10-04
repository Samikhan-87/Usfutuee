
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, useAuth } from '@/context/AuthContext';
import { Button } from '@/components/common/Button';
import { School, Book, FileText, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

// Mock institutions
const MOCK_INSTITUTIONS = [
  { id: '1', name: 'Springfield High School', logo: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1632&q=80' },
  { id: '2', name: 'Riverdale Academy', logo: 'https://images.unsplash.com/photo-1601807576163-587225545555?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1073&q=80' },
  { id: '3', name: 'Westview College', logo: 'https://images.unsplash.com/photo-1594312915251-48db9280c8f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80' }
];

interface PortalAccessProps {
  minimal?: boolean;
}

export const PortalAccess: React.FC<PortalAccessProps> = ({ minimal = false }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedInstitution, setSelectedInstitution] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Get portal title based on user role
  const getPortalTitle = (role: User['role']) => {
    switch (role) {
      case 'student':
        return 'Student Portal';
      case 'teacher':
        return 'Teacher Portal';
      case 'principal':
        return 'Principal Portal';
      case 'parent':
        return 'Parent Portal';
      default:
        return 'Portal Access';
    }
  };
  
  // Get portal icon based on user role
  const getPortalIcon = (role: User['role']) => {
    switch (role) {
      case 'student':
        return Book;
      case 'teacher':
        return FileText;
      case 'principal':
        return School;
      case 'parent':
        return Book;
      default:
        return School;
    }
  };
  
  // Handle portal access
  const handlePortalAccess = () => {
    if (!selectedInstitution && MOCK_INSTITUTIONS.length > 1) {
      toast.error('Please select an institution');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Redirecting to portal...');
      navigate(`/portal/${user?.role}`);
    }, 1000);
  };
  
  // Handle fee payment (for students only)
  const handlePayFees = () => {
    toast.info("Redirecting to payment gateway...");
    setTimeout(() => {
      navigate('/portal/fees');
    }, 1000);
  };
  
  // Portal Icon
  const PortalIcon = getPortalIcon(user?.role || 'student');
  
  if (minimal) {
    return (
      <Button
        variant="outline"
        size="lg"
        className="w-full justify-start"
        leftIcon={<PortalIcon className="text-primary" size={18} />}
        onClick={handlePortalAccess}
      >
        Access {getPortalTitle(user?.role || 'student')}
      </Button>
    );
  }
  
  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm animate-fade-in">
      <div className="flex items-center space-x-3 mb-4">
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
          <PortalIcon className="text-primary" size={20} />
        </div>
        <h2 className="text-xl font-semibold">{getPortalTitle(user?.role || 'student')}</h2>
      </div>
      
      {MOCK_INSTITUTIONS.length > 1 ? (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Select Institution</label>
          <div className="grid gap-3">
            {MOCK_INSTITUTIONS.map((institution) => (
              <button
                key={institution.id}
                className={`flex items-center p-3 border ${
                  selectedInstitution === institution.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border'
                } rounded-lg transition-colors hover:border-primary`}
                onClick={() => setSelectedInstitution(institution.id)}
              >
                <div className="h-10 w-10 rounded-md overflow-hidden mr-3">
                  <img 
                    src={institution.logo} 
                    alt={institution.name} 
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-medium">{institution.name}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-3">
            Connected to:
          </p>
          <div className="flex items-center p-3 border border-primary bg-primary/5 rounded-lg">
            <div className="h-10 w-10 rounded-md overflow-hidden mr-3">
              <img 
                src={MOCK_INSTITUTIONS[0].logo} 
                alt={MOCK_INSTITUTIONS[0].name} 
                className="h-full w-full object-cover"
              />
            </div>
            <span className="font-medium">{MOCK_INSTITUTIONS[0].name}</span>
          </div>
        </div>
      )}
      
      <div className="space-y-3">
        <Button
          fullWidth
          loading={isLoading}
          onClick={handlePortalAccess}
        >
          Access Portal
        </Button>
        
        {user?.role === 'student' && (
          <Button
            variant="outline"
            fullWidth
            leftIcon={<CreditCard size={16} />}
            onClick={handlePayFees}
          >
            Pay Fees
          </Button>
        )}
      </div>
    </div>
  );
};
