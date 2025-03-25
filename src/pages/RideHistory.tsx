
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Star, MapPin } from 'lucide-react';
import AnimatedTransition from '@/components/AnimatedTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import Navbar from '@/components/Navbar';
import { useUser } from '@/contexts/UserContext';
import { RideHistory as RideHistoryType } from '@/contexts/UserContext';
import { Avatar } from '@/components/ui/avatar';
import { format } from 'date-fns';

const RideHistory: React.FC = () => {
  const { rideHistory } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  
  const completedRides = rideHistory.filter(ride => ride.status === 'completed');
  const cancelledRides = rideHistory.filter(ride => ride.status === 'cancelled');
  
  const filteredRides = rideHistory.filter(ride => 
    ride.pickupLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ride.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ride.driverName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col">
      <Navbar title="Ride History" />
      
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
          
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-appBlue">Your Ride History</h1>
            <p className="text-gray-500">View all your past rides</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="glass-card p-6 rounded-xl shadow-lg mb-6">
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search rides by location or driver"
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              <Tabs defaultValue="all">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                  <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
                </TabsList>
                
                <TabsContent value="all">
                  <RideList rides={filteredRides} emptyMessage="No rides found" />
                </TabsContent>
                
                <TabsContent value="completed">
                  <RideList 
                    rides={completedRides.filter(ride => 
                      ride.pickupLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      ride.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      ride.driverName.toLowerCase().includes(searchQuery.toLowerCase())
                    )} 
                    emptyMessage="No completed rides found" 
                  />
                </TabsContent>
                
                <TabsContent value="cancelled">
                  <RideList 
                    rides={cancelledRides.filter(ride => 
                      ride.pickupLocation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      ride.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      ride.driverName.toLowerCase().includes(searchQuery.toLowerCase())
                    )} 
                    emptyMessage="No cancelled rides found" 
                  />
                </TabsContent>
              </Tabs>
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

interface RideListProps {
  rides: RideHistoryType[];
  emptyMessage: string;
}

const RideList: React.FC<RideListProps> = ({ rides, emptyMessage }) => {
  if (rides.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {rides.map((ride) => (
        <div key={ride.id} className="border rounded-lg p-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <p className="text-sm text-gray-500">
                {format(new Date(ride.date), 'PPP')} at {format(new Date(ride.date), 'p')}
              </p>
              <div className="text-lg font-medium mt-1">D{ride.price.toFixed(2)}</div>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              ride.status === 'completed' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {ride.status === 'completed' ? 'Completed' : 'Cancelled'}
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <div className="flex items-start mb-2">
                <MapPin className="h-4 w-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">From</p>
                  <p className="text-gray-600">{ride.pickupLocation}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="h-4 w-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">To</p>
                  <p className="text-gray-600">{ride.destination}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 md:ml-6 flex items-center md:flex-col md:items-end">
              <Avatar className="h-10 w-10 mr-3 md:mr-0 md:mb-2">
                <img 
                  src={ride.driverAvatar || 'https://randomuser.me/api/portraits/men/41.jpg'} 
                  alt={ride.driverName} 
                  className="object-cover"
                />
              </Avatar>
              <div className="md:text-right">
                <p className="text-sm font-medium">{ride.driverName}</p>
                <div className="flex items-center md:justify-end">
                  <Star className="h-3 w-3 text-yellow-500 mr-1" fill="currentColor" />
                  <p className="text-xs text-gray-500">{ride.driverRating.toFixed(1)}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-3 border-t flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Paid with {ride.paymentMethod}
            </div>
            
            <Button variant="outline" size="sm">View Details</Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RideHistory;
