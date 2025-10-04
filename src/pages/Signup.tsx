
import React from 'react';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { SignupForm } from '@/components/auth/SignupForm';

const Signup: React.FC = () => {
  return (
    <AuthLayout 
      title="Create an account" 
      subtitle="Join the EduConnect community"
    >
      <SignupForm />
    </AuthLayout>
  );
};

export default Signup;
