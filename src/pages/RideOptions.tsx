
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import RideCard from '@/components/RideCard';

interface LocationState {
  pickupLocation: string;
  destination: string;
  rideSchedule: string;
}

interface RideOption {
  id: string;
  title: string;
  description: string;
  price: number;
  estimatedTime: string;
  capacity: number;
}

const RideOptions = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { pickupLocation, destination, rideSchedule } = (location.state as LocationState) || {
    pickupLocation: '',
    destination: '',
    rideSchedule: 'now'
  };
  
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [options, setOptions] = useState<RideOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Redirect if no location data
    if (!pickupLocation || !destination) {
      navigate('/');
      return;
    }
    
    // Simulate API call to get ride options
    const fetchOptions = () => {
      setIsLoading(true);
      setTimeout(() => {
        setOptions([
          {
            id: 'pool',
            title: 'Pool',
            description: 'Share your ride and save',
            price: 120,
            estimatedTime: '25 min',
            capacity: 3
          },
          {
            id: 'standard',
            title: 'Standard',
            description: 'Comfortable ride for 1-4 people',
            price: 200,
            estimatedTime: '20 min',
            capacity: 4
          },
          {
            id: 'premium',
            title: 'Premium',
            description: 'High-end vehicles with top-rated drivers',
            price: 350,
            estimatedTime: '18 min',
            capacity: 4
          }
        ]);
        setIsLoading(false);
      }, 1000);
    };
    
    fetchOptions();
  }, [pickupLocation, destination, navigate]);
  
  const handleOptionSelect = (id: string) => {
    setSelectedOption(id);
  };
  
  const handleContinue = () => {
    if (selectedOption) {
      const selectedRide = options.find(option => option.id === selectedOption);
      navigate('/matching', {
        state: {
          pickupLocation,
          destination,
          rideSchedule,
          rideOption: selectedRide
        }
      });
    }
  };
  
  const handleBack = () => {
    navigate(-1);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white">
      <Navbar title="Choose Your Ride" />
      
      <div className="flex-1 container mx-auto px-4 py-6 flex flex-col">
        <button 
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-6"
          onClick={handleBack}
        >
          <ArrowLeft size={18} className="mr-1" />
          Back
        </button>
        
        <div className="max-w-3xl mx-auto w-full">
          <div className="glass-card p-5 rounded-2xl shadow-lg mb-6">
            <h2 className="text-xl font-bold text-appBlue mb-4">Choose a Ride Option</h2>
            
            <div className="flex justify-between text-sm text-gray-500 mb-2 px-1">
              <div>From: <span className="font-medium text-gray-700">{pickupLocation}</span></div>
              <div>To: <span className="font-medium text-gray-700">{destination}</span></div>
            </div>
            
            {isLoading ? (
              <div className="py-8 flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4"></div>
                <p className="text-gray-600">Finding the best rides for you...</p>
              </div>
            ) : (
              <div className="space-y-4 mt-6">
                {options.map((option) => (
                  <RideCard
                    key={option.id}
                    title={option.title}
                    description={option.description}
                    price={option.price}
                    estimatedTime={option.estimatedTime}
                    capacity={option.capacity}
                    isSelected={selectedOption === option.id}
                    onClick={() => handleOptionSelect(option.id)}
                  />
                ))}
              </div>
            )}
          </div>
          
          <Button
            variant="primary"
            fullWidth
            disabled={!selectedOption || isLoading}
            onClick={handleContinue}
            className="h-12 rounded-xl"
          >
            Confirm {selectedOption && options.find(o => o.id === selectedOption)?.title} Ride
          </Button>
          
          <div className="mt-6 glass-card p-4 rounded-xl text-sm text-gray-600">
            <p className="flex items-center">
              <Users size={16} className="mr-2 text-gray-500" />
              Pool rides match you with other passengers heading in the same direction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RideOptions;
