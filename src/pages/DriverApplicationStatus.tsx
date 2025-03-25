
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import AnimatedTransition from '@/components/AnimatedTransition';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Map from '@/components/Map';

// Define the application status type
type ApplicationStatus = 'pending' | 'approved' | 'rejected';

const DriverApplicationStatus: React.FC = () => {
  // In a real app, this would come from an API or context
  const applicationStatus = 'pending' as ApplicationStatus;
  const submissionDate = '2023-11-15';
  const lastUpdated = '2023-11-18';
  
  // Mock reasons for rejection (only used if status is rejected)
  const rejectionReasons = [
    'Vehicle does not meet our minimum requirements (year 2010 or newer)',
    'Driver\'s license expired or invalid',
    'Background check could not be completed'
  ];
  
  // Use properly typed boolean variables for status checks
  const isPending = applicationStatus === 'pending';
  const isApproved = applicationStatus === 'approved';
  const isRejected = applicationStatus === 'rejected';
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col">
      <Navbar title="Application Status" />
      
      <div className="flex-1 container mx-auto px-4 py-6">
        <AnimatedTransition>
          <div className="mb-4">
            <Link 
              to="/profile"
              className="inline-flex items-center text-gray-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Profile
            </Link>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <StatusCard 
              status={applicationStatus}
              submissionDate={submissionDate}
              lastUpdated={lastUpdated}
              rejectionReasons={isRejected ? rejectionReasons : []}
            />
            
            <div className="mt-8">
              <TimelineProgress status={applicationStatus} />
            </div>
            
            <div className="mt-8 space-y-4">
              {isPending && (
                <div className="glass-card p-6 rounded-xl bg-amber-50 border border-amber-200">
                  <h3 className="font-semibold flex items-center text-amber-800">
                    <Clock className="h-5 w-5 mr-2" />
                    Application in Review
                  </h3>
                  <p className="mt-2 text-amber-700">
                    Your application is currently being reviewed by our team. This process usually takes 1-3 business days.
                    You'll be notified via email once a decision has been made.
                  </p>
                </div>
              )}
              
              {isApproved && (
                <div className="glass-card p-6 rounded-xl bg-green-50 border border-green-200">
                  <h3 className="font-semibold flex items-center text-green-800">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Application Approved
                  </h3>
                  <p className="mt-2 text-green-700">
                    Congratulations! Your application to become a driver has been approved.
                    You can now start accepting ride requests through the driver app.
                  </p>
                  <div className="mt-4">
                    <Button className="bg-green-600 hover:bg-green-700">
                      Download Driver App
                    </Button>
                  </div>
                </div>
              )}
              
              {isRejected && (
                <div className="glass-card p-6 rounded-xl bg-red-50 border border-red-200">
                  <h3 className="font-semibold flex items-center text-red-800">
                    <XCircle className="h-5 w-5 mr-2" />
                    Application Not Approved
                  </h3>
                  <p className="mt-2 text-red-700">
                    Unfortunately, we couldn't approve your driver application at this time.
                    You can address the issues below and reapply after 30 days.
                  </p>
                  <div className="mt-4">
                    <Button className="bg-red-600 hover:bg-red-700">
                      Contact Support
                    </Button>
                  </div>
                </div>
              )}
              
              <div className="glass-card p-6 rounded-xl">
                <h3 className="font-semibold mb-4">Need Assistance?</h3>
                <p className="text-gray-600 mb-4">
                  If you have any questions about your application or need assistance,
                  our support team is here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="outline">
                    Contact Support
                  </Button>
                  <Button variant="outline">
                    View Application FAQs
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </AnimatedTransition>
      </div>
      
      <footer className="mt-auto py-6 bg-gray-50">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          © 2025 Alan Tucker.
        </div>
      </footer>
    </div>
  );
};

interface StatusCardProps {
  status: ApplicationStatus;
  submissionDate: string;
  lastUpdated: string;
  rejectionReasons: string[];
}

const StatusCard: React.FC<StatusCardProps> = ({
  status,
  submissionDate,
  lastUpdated,
  rejectionReasons
}) => {
  const statusColors = {
    pending: 'bg-amber-100 text-amber-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  };
  
  const statusIcons = {
    pending: <Clock className="h-5 w-5 mr-2" />,
    approved: <CheckCircle className="h-5 w-5 mr-2" />,
    rejected: <XCircle className="h-5 w-5 mr-2" />
  };
  
  const statusText = {
    pending: 'Under Review',
    approved: 'Approved',
    rejected: 'Not Approved'
  };
  
  return (
    <div className="glass-card p-6 rounded-xl shadow-lg">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold text-appBlue">Driver Application</h2>
          <p className="text-gray-500 text-sm">
            Submitted on {submissionDate}
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full flex items-center ${statusColors[status]}`}>
          {statusIcons[status]}
          <span className="font-medium">{statusText[status]}</span>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-medium text-gray-500">Application ID</h4>
            <p className="font-mono">APP-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-500">Last Updated</h4>
            <p>{lastUpdated}</p>
          </div>
        </div>
        
        {status === 'rejected' && rejectionReasons.length > 0 && (
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-500 mb-2">Reason(s) for Rejection</h4>
            <ul className="space-y-2">
              {rejectionReasons.map((reason, index) => (
                <li key={index} className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-red-500 mr-2 flex-shrink-0" />
                  <span className="text-sm">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

interface TimelineProgressProps {
  status: ApplicationStatus;
}

const TimelineProgress: React.FC<TimelineProgressProps> = ({ status }) => {
  const steps = [
    { id: 1, name: 'Application Submitted', completed: true },
    { id: 2, name: 'Document Verification', completed: status !== 'pending' },
    { id: 3, name: 'Background Check', completed: status === 'approved' },
    { id: 4, name: 'Final Decision', completed: status === 'approved' || status === 'rejected' }
  ];
  
  return (
    <div className="space-y-6">
      <h3 className="font-semibold">Application Progress</h3>
      
      <div className="relative">
        {/* Connecting line */}
        <div className="absolute left-5 inset-y-0 w-0.5 bg-gray-200" />
        
        {/* Steps */}
        <div className="space-y-8 relative">
          {steps.map((step) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: step.id * 0.1 }}
              className="flex items-start relative"
            >
              <div className={`rounded-full h-10 w-10 flex items-center justify-center z-10 
                ${step.completed 
                  ? 'bg-primary text-white' 
                  : 'bg-gray-200 text-gray-400'}`}
              >
                {step.completed ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <span>{step.id}</span>
                )}
              </div>
              <div className="ml-4 min-h-10 flex items-center">
                <h4 className={`font-medium ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                  {step.name}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DriverApplicationStatus;
