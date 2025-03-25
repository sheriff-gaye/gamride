
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Car, Phone, MessageSquare, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import Map from '@/components/Map';

interface LocationState {
  pickupLocation: string;
  destination: string;
  rideSchedule: string;
  rideOption: {
    id: string;
    title: string;
    price: number;
  };
}

const DriverMatching = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { pickupLocation, destination, rideOption } = (location.state as LocationState) || {
    pickupLocation: '',
    destination: '',
    rideOption: { id: '', title: '', price: 0 }
  };
  
  const [matchingStatus, setMatchingStatus] = useState<'searching' | 'matched' | 'arriving'>('searching');
  const [driverEta, setDriverEta] = useState(5);
  const [progress, setProgress] = useState(0);
  const [showDriverMovement, setShowDriverMovement] = useState(false);
  
  useEffect(() => {
    // Redirect if no location data
    if (!pickupLocation || !destination || !rideOption.id) {
      navigate('/');
      return;
    }
    
    // Simulate driver matching process
    const searchTimeout = setTimeout(() => {
      setMatchingStatus('matched');
      setShowDriverMovement(true); // Start showing driver movement after finding a match
      
      // Simulate driver arriving countdown
      const arrivingTimeout = setTimeout(() => {
        setMatchingStatus('arriving');
      }, 8000); // Allow enough time for the driver animation to complete
      
      return () => clearTimeout(arrivingTimeout);
    }, 4000);
    
    // Update progress bar
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
    
    // Update ETA countdown
    const etaInterval = setInterval(() => {
      setDriverEta(prev => {
        if (prev <= 1) {
          clearInterval(etaInterval);
          return 1;
        }
        return prev - 1;
      });
    }, 5000);
    
    return () => {
      clearTimeout(searchTimeout);
      clearInterval(progressInterval);
      clearInterval(etaInterval);
    };
  }, [pickupLocation, destination, rideOption.id, navigate]);
  
  const handleContinue = () => {
    navigate('/status', {
      state: {
        pickupLocation,
        destination,
        rideOption,
        driver: {
          name: 'Modou Jallow',
          rating: 4.8,
          vehicle: 'Toyota Corolla',
          licensePlate: 'BJL 7291'
        }
      }
    });
  };
  
  const handleCancel = () => {
    if (confirm('Are you sure you want to cancel this ride?')) {
      navigate('/');
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white">
      <Navbar title={matchingStatus === 'searching' ? 'Finding a Driver' : 'Driver Matched'} />
      
      <div className="flex-1 container mx-auto px-4 py-6 flex flex-col">
        <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row gap-6">
          {/* Map Section */}
          <div className="flex-1 glass-card rounded-2xl shadow-lg overflow-hidden h-[300px] md:h-auto order-2 md:order-1">
            <Map
              pickupLocation={pickupLocation}
              destination={destination}
              showDriverMovement={showDriverMovement}
              className="h-full"
            />
          </div>
          
          {/* Driver Matching Section */}
          <div className="w-full md:w-[380px] flex-shrink-0 flex flex-col order-1 md:order-2">
            <div className="glass-card p-5 rounded-2xl shadow-lg">
              {matchingStatus === 'searching' && (
                <div className="py-6">
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <Car size={28} className="text-primary animate-pulse" />
                    </div>
                  </div>
                  
                  <h2 className="text-xl font-bold text-center text-appBlue mb-2">Finding your driver</h2>
                  <p className="text-center text-gray-500 mb-6">This may take a few moments</p>
                  
                  <div className="w-full h-2 bg-gray-100 rounded-full mb-6">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm text-gray-600 mb-8">
                    <span>Ride: {rideOption.title}</span>
                    <span>Price: D{rideOption.price}</span>
                  </div>
                  
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={handleCancel}
                    leftIcon={<X size={16} />}
                  >
                    Cancel
                  </Button>
                </div>
              )}
              
              {(matchingStatus === 'matched' || matchingStatus === 'arriving') && (
                <div className="py-4 animate-fade-in">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden">
                      <img 
                        src="https://i.pravatar.cc/150?img=68" 
                        alt="Driver" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div>
                      <h2 className="font-bold text-lg text-appBlue">Modou Jallow</h2>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg 
                              key={star} 
                              className={`w-4 h-4 ${star <= 4 ? 'text-yellow-400' : 'text-gray-300'}`} 
                              fill="currentColor" 
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">4.8</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass-card bg-white/50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-medium text-appBlue">Toyota Corolla</h3>
                      <span className="text-sm font-bold text-gray-700">BJL 7291</span>
                    </div>
                    
                    <div className="bg-primary/5 text-primary font-medium text-center py-3 rounded-lg">
                      {matchingStatus === 'matched' ? 'Driver is on the way' : `Arriving in ${driverEta} minute${driverEta !== 1 ? 's' : ''}`}
                    </div>
                  </div>
                  
                  <div className="flex gap-3 mb-6">
                    <Button
                      variant="outline"
                      fullWidth
                      leftIcon={<Phone size={16} />}
                      className="flex-1"
                    >
                      Call
                    </Button>
                    
                    <Button
                      variant="outline"
                      fullWidth
                      leftIcon={<MessageSquare size={16} />}
                      className="flex-1"
                    >
                      Message
                    </Button>
                  </div>
                  
                  {matchingStatus === 'arriving' && (
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={handleContinue}
                      className="animate-fade-in"
                    >
                      Continue
                    </Button>
                  )}
                  
                  <button
                    className="w-full text-sm text-gray-500 mt-4 hover:text-gray-700 transition-colors"
                    onClick={handleCancel}
                  >
                    Cancel Ride
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverMatching;
