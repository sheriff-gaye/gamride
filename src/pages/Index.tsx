
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, MapPin, Clock, LogIn } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Button from '@/components/Button';
import LocationInput from '@/components/LocationInput';
import Map from '@/components/Map';
import { useUser } from '@/contexts/UserContext';
import AnimatedTransition from '@/components/AnimatedTransition';

const recentLocations = [
  { id: 1, name: "Home", address: "Banjul, Gambia" },
  { id: 2, name: "Work", address: "Senegambia, Gambia" },
  { id: 3, name: "University", address: "University of The Gambia" }
];

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useUser();
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [isReady, setIsReady] = useState(false);
  const [animateBackground, setAnimateBackground] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    setTimeout(() => {
      setAnimateBackground(true);
    }, 300);
  }, []);

  useEffect(() => {
    setIsReady(pickupLocation.trim() !== '' && destination.trim() !== '');
  }, [pickupLocation, destination]);

  const handleRecentLocationClick = (location: { name: string, address: string }) => {
    if (!pickupLocation) {
      setPickupLocation(location.address);
    } else if (!destination) {
      setDestination(location.address);
    }
  };

  const handleBookRide = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    if (isReady) {
      navigate('/book', { 
        state: { 
          pickupLocation, 
          destination 
        } 
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-6 flex flex-col">
        <AnimatedTransition>
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold text-appBlue mb-3">Where are you going?</h1>
            <p className="text-gray-500 max-w-md mx-auto">Book a shared ride in Gambia at the most affordable price.</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl mx-auto">
            {/* Location & Booking Form */}
            <div className="w-full md:w-[400px] flex-shrink-0 flex flex-col">
              <div className={`glass-card p-5 rounded-2xl transition-all duration-700 shadow-lg ${animateBackground ? 'bg-white/80' : 'bg-white/40'}`}>
                <LocationInput
                  label="Pick up"
                  placeholder="Enter pickup location"
                  value={pickupLocation}
                  onChange={setPickupLocation}
                  className="mb-4"
                />
                
                <LocationInput
                  label="Destination"
                  placeholder="Where to?"
                  value={destination}
                  onChange={setDestination}
                  className="mb-6"
                />
                
                <Button
                  variant="primary"
                  fullWidth
                  disabled={!isReady}
                  onClick={handleBookRide}
                  rightIcon={isAuthenticated ? <ChevronRight size={18} /> : <LogIn size={18} />}
                  className="h-12 rounded-xl"
                >
                  {isAuthenticated ? 'Book a Ride' : 'Sign in to Book'}
                </Button>
              </div>
              
              {/* Recent places */}
              {isAuthenticated && (
                <div className="mt-6 glass-card p-5 rounded-xl">
                  <h3 className="font-medium text-gray-700 mb-3">Recent Places</h3>
                  <div className="space-y-3">
                    {recentLocations.map((location) => (
                      <div 
                        key={location.id}
                        className="flex items-center p-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                        onClick={() => handleRecentLocationClick(location)}
                      >
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                          <MapPin size={16} className="text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">{location.name}</p>
                          <p className="text-sm text-gray-500">{location.address}</p>
                        </div>
                        <ChevronRight size={16} className="text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Map Preview */}
            <div className="flex-1 glass-card rounded-2xl shadow-lg overflow-hidden h-[500px] md:h-auto">
              <Map
                pickupLocation={pickupLocation}
                destination={destination}
                className="h-full"
              />
            </div>
          </div>
          
          {/* Promo Section */}
          <div className="mt-12 glass-card rounded-xl p-6 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <h2 className="text-xl font-bold text-appBlue mb-2">First Ride Free!</h2>
                <p className="text-gray-600">New users get their first ride free up to D100.</p>
              </div>
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => isAuthenticated ? navigate('/book') : navigate('/register')}
              >
                {isAuthenticated ? 'Claim Offer' : 'Sign Up & Claim'}
              </Button>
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

export default Index;
