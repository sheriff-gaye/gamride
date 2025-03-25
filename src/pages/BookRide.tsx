
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import Map from '@/components/Map';

interface LocationState {
  pickupLocation: string;
  destination: string;
}

const BookRide = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { pickupLocation, destination } = (location.state as LocationState) || { 
    pickupLocation: '', 
    destination: '' 
  };
  
  const [rideSchedule, setRideSchedule] = useState('now');
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    // Redirect if no location data
    if (!pickupLocation || !destination) {
      navigate('/');
    }
  }, [pickupLocation, destination, navigate]);
  
  const handleContinue = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/options', {
        state: {
          pickupLocation,
          destination,
          rideSchedule
        }
      });
    }, 800);
  };
  
  const handleBack = () => {
    navigate(-1);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white">
      <Navbar title="Book a Ride" />
      
      <div className="flex-1 container mx-auto px-4 py-6 flex flex-col">
        <button 
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-6"
          onClick={handleBack}
        >
          <ArrowLeft size={18} className="mr-1" />
          Back
        </button>
        
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl mx-auto">
          {/* Booking Form */}
          <div className="w-full md:w-[400px] flex-shrink-0">
            <div className="glass-card p-5 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold text-appBlue mb-4">Ride Details</h2>
              
              <div className="mb-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1 text-gray-700">Pick up</label>
                  <div className="glass-input py-3 px-3 rounded-lg">
                    {pickupLocation || "Select pickup location"}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">Destination</label>
                  <div className="glass-input py-3 px-3 rounded-lg">
                    {destination || "Select destination"}
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-medium text-gray-700 mb-3">When do you want to ride?</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    className={`flex flex-col items-center justify-center py-3 px-4 rounded-lg transition-colors ${
                      rideSchedule === 'now' 
                        ? 'bg-primary/10 text-primary border border-primary/30' 
                        : 'border border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => setRideSchedule('now')}
                  >
                    <Clock size={20} className="mb-1" />
                    <span className="text-sm font-medium">Now</span>
                  </button>
                  
                  <button
                    className={`flex flex-col items-center justify-center py-3 px-4 rounded-lg transition-colors ${
                      rideSchedule === 'schedule' 
                        ? 'bg-primary/10 text-primary border border-primary/30' 
                        : 'border border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => setRideSchedule('schedule')}
                  >
                    <Calendar size={20} className="mb-1" />
                    <span className="text-sm font-medium">Schedule</span>
                  </button>
                </div>
              </div>
              
              {rideSchedule === 'schedule' && (
                <div className="mb-6 animate-fade-in">
                  <label className="block text-sm font-medium mb-1 text-gray-700">Select Date & Time</label>
                  <input 
                    type="datetime-local" 
                    className="glass-input w-full py-3 px-3 rounded-lg"
                  />
                </div>
              )}
              
              <Button
                variant="primary"
                fullWidth
                isLoading={isLoading}
                onClick={handleContinue}
                className="h-12 rounded-xl"
              >
                Continue
              </Button>
            </div>
          </div>
          
          {/* Map Preview */}
          <div className="flex-1 glass-card rounded-2xl shadow-lg overflow-hidden h-[400px] md:h-auto">
            <Map
              pickupLocation={pickupLocation}
              destination={destination}
              className="h-full"
            />
          </div>
        </div>
        
        {/* Fare Estimate */}
        <div className="mt-6 glass-card p-5 rounded-xl max-w-5xl mx-auto">
          <h3 className="font-medium text-gray-700 mb-3">Fare Estimate</h3>
          <p className="text-sm text-gray-600">
            The fare for this trip will be calculated based on distance, time, and demand. 
            You'll see available ride options on the next screen.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookRide;
