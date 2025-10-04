
// Replace the Button component with a version that supports loading and leftIcon props
import React, { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Calendar, ChevronRight, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

// Mock payment history
const PAYMENT_HISTORY = [
  { id: 1, description: 'Tuition Fee - Fall 2023', amount: '$1,200.00', date: '2023-08-15', status: 'paid' },
  { id: 2, description: 'Library Fee - Fall 2023', amount: '$50.00', date: '2023-08-15', status: 'paid' },
  { id: 3, description: 'Sports Fee - Fall 2023', amount: '$100.00', date: '2023-08-15', status: 'paid' },
  { id: 4, description: 'Tuition Fee - Spring 2023', amount: '$1,200.00', date: '2023-02-10', status: 'paid' },
  { id: 5, description: 'Exam Fee - Spring 2023', amount: '$75.00', date: '2023-04-05', status: 'paid' },
];

// Mock pending fees
const PENDING_FEES = [
  { id: 1, description: 'Tuition Fee - Spring 2024', amount: '$1,200.00', dueDate: '2024-01-15' },
  { id: 2, description: 'Library Fee - Spring 2024', amount: '$50.00', dueDate: '2024-01-15' },
  { id: 3, description: 'Computer Lab Fee - Spring 2024', amount: '$80.00', dueDate: '2024-01-15' },
];

const PortalFees: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pending');
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Handle back to portal
  const handleBack = () => {
    navigate('/portal/student');
  };
  
  // Calculate total pending amount
  const totalPending = PENDING_FEES.reduce((sum, fee) => {
    return sum + parseFloat(fee.amount.replace('$', '').replace(',', ''));
  }, 0);
  
  // Handle payment process
  const handlePayment = () => {
    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('Payment processed successfully!');
      
      // Navigate back to portal after successful payment
      setTimeout(() => {
        navigate('/portal/student');
      }, 1500);
    }, 2000);
  };
  
  return (
    <MainLayout>
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={handleBack}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portal
          </Button>
          <h1 className="text-3xl font-bold tracking-tight">Fees & Payments</h1>
        </div>
        <p className="text-muted-foreground">Manage your educational fees and view payment history</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="grid grid-cols-2 w-full mb-4">
              <TabsTrigger value="pending" onClick={() => setActiveTab('pending')}>Pending Fees</TabsTrigger>
              <TabsTrigger value="history" onClick={() => setActiveTab('history')}>Payment History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="pending" className="space-y-4">
              <div className="bg-card border border-border rounded-xl p-5">
                <h2 className="text-lg font-semibold mb-4">Pending Fees</h2>
                <div className="space-y-3">
                  {PENDING_FEES.map(fee => (
                    <div key={fee.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <h3 className="font-medium">{fee.description}</h3>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <Calendar className="h-3 w-3 mr-1" />
                          Due: {new Date(fee.dueDate).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{fee.amount}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Pending</span>
                    <span className="text-xl font-bold">${totalPending.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="history" className="space-y-4">
              <div className="bg-card border border-border rounded-xl p-5">
                <h2 className="text-lg font-semibold mb-4">Payment History</h2>
                <div className="space-y-3">
                  {PAYMENT_HISTORY.map(payment => (
                    <div key={payment.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <h3 className="font-medium">{payment.description}</h3>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <Calendar className="h-3 w-3 mr-1" />
                          Paid on: {new Date(payment.date).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{payment.amount}</div>
                        <div className="mt-1">
                          <span className="text-xs px-2 py-0.5 bg-green-500/10 text-green-600 rounded-full">
                            Paid
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Paid (2023)</span>
                    <span className="text-xl font-bold">$2,625.00</span>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          {activeTab === 'pending' && (
            <div className="bg-card border border-border rounded-xl p-5">
              <h2 className="text-lg font-semibold mb-4">Payment Methods</h2>
              
              <div className="space-y-3">
                <div 
                  className={`flex items-center justify-between p-4 border ${paymentMethod === 'credit' ? 'border-primary bg-primary/5' : 'border-border'} rounded-lg cursor-pointer transition-colors`}
                  onClick={() => setPaymentMethod('credit')}
                >
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-blue-500/10 rounded-md flex items-center justify-center mr-3">
                      <CreditCard className="h-5 w-5 text-blue-500" />
                    </div>
                    <div>
                      <h3 className="font-medium">Credit / Debit Card</h3>
                      <p className="text-xs text-muted-foreground">Pay using Visa, Mastercard or other cards</p>
                    </div>
                  </div>
                  <div className={`h-5 w-5 rounded-full border ${paymentMethod === 'credit' ? 'border-primary bg-primary text-white' : 'border-muted'} flex items-center justify-center`}>
                    {paymentMethod === 'credit' && <Check className="h-3 w-3" />}
                  </div>
                </div>
                
                <div 
                  className={`flex items-center justify-between p-4 border ${paymentMethod === 'bank' ? 'border-primary bg-primary/5' : 'border-border'} rounded-lg cursor-pointer transition-colors`}
                  onClick={() => setPaymentMethod('bank')}
                >
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-green-500/10 rounded-md flex items-center justify-center mr-3">
                      <svg className="h-5 w-5 text-green-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2 8L11.7317 3.13416C11.9006 3.04971 12.0994 3.04971 12.2683 3.13416L22 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M20 11V20C20 20.5523 19.5523 21 19 21H5C4.44772 21 4 20.5523 4 20V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M12 17V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 17V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16 17V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium">Bank Transfer</h3>
                      <p className="text-xs text-muted-foreground">Pay directly from your bank account</p>
                    </div>
                  </div>
                  <div className={`h-5 w-5 rounded-full border ${paymentMethod === 'bank' ? 'border-primary bg-primary text-white' : 'border-muted'} flex items-center justify-center`}>
                    {paymentMethod === 'bank' && <Check className="h-3 w-3" />}
                  </div>
                </div>
                
                <div 
                  className={`flex items-center justify-between p-4 border ${paymentMethod === 'wallet' ? 'border-primary bg-primary/5' : 'border-border'} rounded-lg cursor-pointer transition-colors`}
                  onClick={() => setPaymentMethod('wallet')}
                >
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-purple-500/10 rounded-md flex items-center justify-center mr-3">
                      <svg className="h-5 w-5 text-purple-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M22 10H18C16.8954 10 16 10.8954 16 12V12C16 13.1046 16.8954 14 18 14H22" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium">Digital Wallet</h3>
                      <p className="text-xs text-muted-foreground">Pay using digital payment services</p>
                    </div>
                  </div>
                  <div className={`h-5 w-5 rounded-full border ${paymentMethod === 'wallet' ? 'border-primary bg-primary text-white' : 'border-muted'} flex items-center justify-center`}>
                    {paymentMethod === 'wallet' && <Check className="h-3 w-3" />}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <Button 
                  className="w-full h-12 text-base flex items-center justify-center gap-2" 
                  disabled={!paymentMethod || isProcessing}
                  onClick={handlePayment}
                >
                  {isProcessing ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing Payment...
                    </>
                  ) : (
                    <>Pay ${totalPending.toFixed(2)} Now</>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>
        
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="text-lg font-semibold mb-4">Fee Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Due</span>
                <span className="font-bold">${totalPending.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Due Date</span>
                <span className="font-medium">Jan 15, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="text-yellow-600 font-medium">Pending</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-sm text-amber-600">
                <AlertCircle className="h-4 w-4" />
                <span>Payment due in 5 days</span>
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-xl p-5">
            <h2 className="text-lg font-semibold mb-4">Need Help?</h2>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                If you have any questions about your fees or payments, please contact our finance department.
              </p>
              <div className="border border-border rounded-lg p-3">
                <p className="text-sm font-medium">Finance Department</p>
                <p className="text-xs text-muted-foreground mt-1">Email: finance@school.edu</p>
                <p className="text-xs text-muted-foreground">Phone: (123) 456-7890</p>
              </div>
              <Button variant="outline" className="w-full mt-2">Download Fee Statement</Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default PortalFees;
