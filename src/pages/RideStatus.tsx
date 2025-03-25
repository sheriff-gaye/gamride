
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Clock, ThumbsUp, ThumbsDown, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import Map from '@/components/Map';

interface LocationState {
  pickupLocation: string;
  destination: string;
  rideOption: {
    id: string;
    title: string;
    price: number;
  };
  driver: {
    name: string;
    rating: number;
    vehicle: string;
    licensePlate: string;
  };
}

const RideStatus = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { pickupLocation, destination, rideOption, driver } = (location.state as LocationState) || {
    pickupLocation: '',
    destination: '',
    rideOption: { id: '', title: '', price: 0 },
    driver: { name: '', rating: 0, vehicle: '', licensePlate: '' }
  };
  
  const [rideStatus, setRideStatus] = useState<'picked_up' | 'in_progress' | 'completed'>('picked_up');
  const [progress, setProgress] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(18);
  const [rating, setRating] = useState(0);
  const [showDriverMovement, setShowDriverMovement] = useState(true);
  const [rideInProgress, setRideInProgress] = useState(false);
  
  useEffect(() => {
    // Redirect if no location data
    if (!pickupLocation || !destination) {
      navigate('/');
      return;
    }
    
    // Start ride progress animation after 2 seconds
    const startRideTimeout = setTimeout(() => {
      setRideInProgress(true);
    }, 2000);
    
    // Simulate ride progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setRideStatus('completed');
          setShowDriverMovement(false); // Hide driver when ride is complete
          return 100;
        }
        
        const newProgress = prev + 0.5;
        
        // Change status when halfway
        if (newProgress > 40 && rideStatus === 'picked_up') {
          setRideStatus('in_progress');
        }
        
        return newProgress;
      });
    }, 500);
    
    // Update estimated time
    const timeInterval = setInterval(() => {
      setEstimatedTime(prev => {
        if (prev <= 0) {
          clearInterval(timeInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => {
      clearInterval(progressInterval);
      clearInterval(timeInterval);
      clearTimeout(startRideTimeout);
    };
  }, [pickupLocation, destination, navigate, rideStatus]);
  
  const handleFinishRide = () => {
    navigate('/', { replace: true });
  };
  
  const getStatusTitle = () => {
    switch (rideStatus) {
      case 'picked_up':
        return 'Driver picked you up';
      case 'in_progress':
        return 'On the way to destination';
      case 'completed':
        return 'Ride completed';
      default:
        return '';
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white">
      <Navbar title={getStatusTitle()} />
      
      <div className="flex-1 container mx-auto px-4 py-6 flex flex-col">
        <div className="max-w-5xl mx-auto w-full flex flex-col md:flex-row gap-6">
          {/* Map Section */}
          <div className="flex-1 glass-card rounded-2xl shadow-lg overflow-hidden h-[300px] md:h-auto order-2 md:order-1">
            <Map
              pickupLocation={pickupLocation}
              destination={destination}
              showDriverMovement={showDriverMovement}
              rideInProgress={rideInProgress}
              className="h-full"
            />
          </div>
          
          {/* Ride Status Section */}
          <div className="w-full md:w-[380px] flex-shrink-0 flex flex-col order-1 md:order-2">
            <div className="glass-card p-5 rounded-2xl shadow-lg">
              {rideStatus !== 'completed' ? (
                <div className="py-4">
                  <div className="mb-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden">
                        <img 
                          src="https://i.pravatar.cc/150?img=68" 
                          alt="Driver" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div>
                        <h2 className="font-medium text-appBlue">{driver.name}</h2>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="mr-2">{driver.vehicle}</span>
                          <span className="font-medium">{driver.licensePlate}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center mb-4">
                      <div className="w-full">
                        <div className="relative pt-1">
                          <div className="flex mb-2 items-center justify-between">
                            <div className="text-xs font-semibold text-primary">
                              {rideStatus === 'picked_up' ? 'Starting ride' : 'In progress'}
                            </div>
                            <div className="text-xs font-semibold text-primary">
                              {Math.round(progress)}%
                            </div>
                          </div>
                          <div className="flex h-2 mb-4 overflow-hidden rounded-full bg-gray-200">
                            <div
                              style={{ width: `${progress}%` }}
                              className="flex flex-col justify-center rounded-full bg-primary transition-all duration-500"
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between mb-6">
                      <div className="flex items-center text-gray-600">
                        <MapPin size={16} className="mr-1" />
                        <span className="text-sm">{rideStatus === 'picked_up' ? 'Pick up location' : 'On the way'}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-600">
                        <Clock size={16} className="mr-1" />
                        <span className="text-sm">{estimatedTime} min left</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="glass-card bg-white/50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-medium text-gray-700">Ride Summary</h3>
                      <span className="text-sm font-bold text-primary">{rideOption.title}</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>From: {pickupLocation.substring(0, 20)}...</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>To: {destination.substring(0, 20)}...</span>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Total Fare:</span>
                        <span className="font-bold text-appBlue">D{rideOption.price}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-center text-gray-500">
                    Enjoying your ride? You'll be able to rate your experience once completed.
                  </p>
                </div>
              ) : (
                <div className="py-4 animate-fade-in">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                      <CheckIcon className="w-8 h-8 text-green-600" />
                    </div>
                    
                    <h2 className="text-xl font-bold text-appBlue mb-2">Ride Completed</h2>
                    <p className="text-gray-500">You've arrived at your destination</p>
                  </div>
                  
                  <div className="glass-card bg-white/50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-medium text-gray-700">Trip Summary</h3>
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">{new Date().toLocaleDateString()}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Driver:</span>
                        <span className="font-medium">{driver.name}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Vehicle:</span>
                        <span className="font-medium">{driver.vehicle}, {driver.licensePlate}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Ride Type:</span>
                        <span className="font-medium">{rideOption.title}</span>
                      </div>
                    </div>
                    
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Total Paid:</span>
                        <span className="font-bold text-appBlue">D{rideOption.price}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="font-medium text-gray-700 mb-3">Rate your experience</h3>
                    
                    <div className="flex justify-center mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          className="mx-1"
                          onClick={() => setRating(star)}
                        >
                          <Star
                            size={24}
                            className={`${
                              star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                            } transition-colors hover:scale-110`}
                          />
                        </button>
                      ))}
                    </div>
                    
                    <div className="flex gap-2 mb-4">
                      <Button
                        variant="outline"
                        fullWidth
                        leftIcon={<ThumbsUp size={16} />}
                        className="flex-1"
                      >
                        Great trip
                      </Button>
                      
                      <Button
                        variant="outline"
                        fullWidth
                        leftIcon={<ThumbsDown size={16} />}
                        className="flex-1"
                      >
                        Issues
                      </Button>
                    </div>
                  </div>
                  
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={handleFinishRide}
                  >
                    Done
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Check icon component
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

export default RideStatus;
