
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Edit2, User, Phone, Mail, ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AnimatedTransition from '@/components/AnimatedTransition';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/Navbar';
import { useUser } from '@/contexts/UserContext';
import { Avatar } from '@/components/ui/avatar';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const Profile: React.FC = () => {
  const { user } = useUser();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    },
  });

  const onSubmit = (values: ProfileFormValues) => {
    // In a real app, you would update the user profile here
    toast({
      title: 'Profile updated',
      description: 'Your profile has been updated successfully.',
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col">
      <Navbar title="Profile" />
      
      <div className="flex-1 container mx-auto px-4 py-6">
        <AnimatedTransition>
          <div className="mb-4">
            <Link 
              to="/"
              className="inline-flex items-center text-gray-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Home
            </Link>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-appBlue">Your Profile</h1>
            <p className="text-gray-500">Manage your personal information</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="glass-card p-6 rounded-xl shadow-lg mb-6">
              <div className="flex flex-col md:flex-row items-center mb-6 gap-6">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <img 
                      src={user?.avatar || 'https://randomuser.me/api/portraits/men/32.jpg'} 
                      alt={user?.name || 'User'} 
                      className="object-cover"
                    />
                  </Avatar>
                  <Button 
                    size="icon" 
                    variant="secondary" 
                    className="absolute bottom-0 right-0 rounded-full h-8 w-8"
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-xl font-bold">{user?.name}</h2>
                  <p className="text-gray-500">{user?.email}</p>
                  {user?.isDriver && (
                    <span className="inline-block mt-2 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      Driver
                    </span>
                  )}
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(!isEditing)}
                  className="ml-auto"
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </Button>
              </div>
              
              {isEditing ? (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                              <Input 
                                placeholder="Enter your full name" 
                                className="pl-10" 
                                {...field} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                              <Input 
                                placeholder="Enter your email" 
                                className="pl-10" 
                                {...field} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                              <Input 
                                placeholder="Enter your phone number" 
                                className="pl-10" 
                                {...field} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button type="submit" className="w-full">
                      Save Changes
                      <Save className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </Form>
              ) : (
                <div className="space-y-4">
                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500 mb-1">Full Name</p>
                    <p className="font-medium">{user?.name}</p>
                  </div>
                  
                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="font-medium">{user?.email}</p>
                  </div>
                  
                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                    <p className="font-medium">{user?.phone}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Member Since</p>
                    <p className="font-medium">
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/payment-methods" className="glass-card p-5 rounded-xl hover:shadow-md transition-shadow">
                <h3 className="font-semibold mb-2">Payment Methods</h3>
                <p className="text-sm text-gray-500">Manage your payment options</p>
              </Link>
              
              <Link to="/ride-history" className="glass-card p-5 rounded-xl hover:shadow-md transition-shadow">
                <h3 className="font-semibold mb-2">Ride History</h3>
                <p className="text-sm text-gray-500">View your past trips</p>
              </Link>
              
              <Link to="/settings" className="glass-card p-5 rounded-xl hover:shadow-md transition-shadow">
                <h3 className="font-semibold mb-2">Settings</h3>
                <p className="text-sm text-gray-500">App preferences and account settings</p>
              </Link>
              
              {!user?.isDriver && (
                <Link to="/become-driver" className="glass-card p-5 rounded-xl hover:shadow-md transition-shadow">
                  <h3 className="font-semibold mb-2">Become a Driver</h3>
                  <p className="text-sm text-gray-500">Start earning by driving with us</p>
                </Link>
              )}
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

export default Profile;
