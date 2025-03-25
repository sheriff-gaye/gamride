
import React from 'react';
import { MapPin, Car } from 'lucide-react';

interface MapProps {
  pickupLocation?: string;
  destination?: string;
  className?: string;
  driverLocation?: { lat: number; lng: number };
  showDriverMovement?: boolean;
  rideInProgress?: boolean;
}

const Map: React.FC<MapProps> = ({ 
  pickupLocation, 
  destination, 
  className,
  showDriverMovement = false,
  rideInProgress = false
}) => {
  // For the mock, we'll use a fixed location regardless of the props
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2881175697486!2d-16.680778!3d13.470555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec29a3707daa3d1%3A0xbc31ee0843def79d!2sKairaba%20Ave%2C%20Serrekunda%2C%20Gambia!5e0!3m2!1sen!2sus!4v1692383255884!5m2!1sen!2sus";
  
  return (
    <div className={`map-container relative ${className}`}>
      {/* Google Maps iframe */}
      <div className="absolute inset-0 overflow-hidden rounded-lg">
        <iframe 
          src={mapUrl}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps - Kairaba Ave, Serrekunda"
          aria-label="Google Maps showing Kairaba Ave, Serrekunda"
        ></iframe>
      </div>
      
      {/* Overlay pins and markers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Pickup location pin */}
        {pickupLocation && (
          <div className="absolute top-[30%] left-[30%] transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative">
              <MapPin size={32} className="text-primary drop-shadow-md" />
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 translate-y-full bg-white text-xs px-2 py-1 rounded-full shadow-md whitespace-nowrap">
                Pick up
              </div>
            </div>
          </div>
        )}
        
        {/* Destination pin */}
        {destination && (
          <div className="absolute top-[60%] left-[60%] transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative">
              <MapPin size={32} className="text-red-500 drop-shadow-md" />
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 translate-y-full bg-white text-xs px-2 py-1 rounded-full shadow-md whitespace-nowrap">
                Destination
              </div>
            </div>
          </div>
        )}
        
        {/* Driver car icon */}
        {showDriverMovement && (
          <div className="absolute top-[40%] left-[40%] transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="relative">
              <div className="bg-white rounded-full p-1 shadow-md">
                <Car size={24} className="text-primary" />
              </div>
            </div>
          </div>
        )}
        
        {/* Path progress indicator for ride in progress */}
        {rideInProgress && (
          <div className="absolute top-2 right-2 bg-white/90 rounded-md shadow-md p-2 z-30">
            <div className="w-32 h-2 bg-gray-200 rounded-full">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `50%` }}
              ></div>
            </div>
            <div className="text-xs text-center mt-1 text-gray-600">
              50% to destination
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Map;
