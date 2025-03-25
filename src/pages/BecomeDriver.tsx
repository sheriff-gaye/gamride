
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Upload, Check, CarFront, FileText, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AnimatedTransition from '@/components/AnimatedTransition';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Navbar from '@/components/Navbar';
import { useNavigate } from 'react-router-dom';

const driverSchema = z.object({
  licenseNumber: z.string().min(5, 'License number must be at least 5 characters'),
  vehicleType: z.string().min(1, 'Please select a vehicle type'),
  vehicleModel: z.string().min(2, 'Please enter your vehicle model'),
  vehicleYear: z.string()
    .refine(val => /^\d{4}$/.test(val), { message: 'Please enter a valid year' })
    .refine(val => {
      const year = parseInt(val, 10);
      const currentYear = new Date().getFullYear();
      return year >= 1990 && year <= currentYear;
    }, { message: 'Year must be between 1990 and current year' }),
  vehicleColor: z.string().min(2, 'Please enter your vehicle color'),
  vehiclePlate: z.string().min(2, 'Please enter your vehicle plate number'),
});

type DriverFormValues = z.infer<typeof driverSchema>;

const BecomeDriver: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{
    licensePhoto: string | null;
    vehiclePhoto: string | null;
    identityPhoto: string | null;
  }>({
    licensePhoto: null,
    vehiclePhoto: null,
    identityPhoto: null,
  });
  
  const form = useForm<DriverFormValues>({
    resolver: zodResolver(driverSchema),
    defaultValues: {
      licenseNumber: '',
      vehicleType: '',
      vehicleModel: '',
      vehicleYear: '',
      vehicleColor: '',
      vehiclePlate: '',
    },
  });

  const onSubmit = async (values: DriverFormValues) => {
    // Check if all required files are uploaded
    if (!uploadedFiles.licensePhoto || !uploadedFiles.vehiclePhoto || !uploadedFiles.identityPhoto) {
      toast({
        variant: 'destructive',
        title: 'Missing documents',
        description: 'Please upload all required documents.',
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      
      toast({
        title: 'Application submitted!',
        description: 'Your driver application is under review. We will notify you of the result.',
      });
      
      navigate('/driver-application-status');
    }, 2000);
  };
  
  const handleFileUpload = (fileType: keyof typeof uploadedFiles) => {
    // Simulate file upload with a placeholder image
    const placeholderImages = {
      licensePhoto: 'https://placehold.co/400x250/e6f7ff/0099cc?text=License+Document',
      vehiclePhoto: 'https://placehold.co/400x250/f0f7ff/3366cc?text=Vehicle+Photo',
      identityPhoto: 'https://placehold.co/400x250/fff6e6/cc9933?text=ID+Document',
    };
    
    // In a real app, you would handle actual file uploads
    setUploadedFiles({
      ...uploadedFiles,
      [fileType]: placeholderImages[fileType],
    });
    
    toast({
      title: 'File uploaded',
      description: 'Your document has been uploaded successfully.',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col">
      <Navbar title="Become a Driver" />
      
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
            <h1 className="text-2xl md:text-3xl font-bold text-appBlue">Become a Driver</h1>
            <p className="text-gray-500">Join our network and start earning</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="glass-card p-6 rounded-xl shadow-lg mb-6">
              <div className="border-b pb-4 mb-6">
                <h2 className="text-xl font-semibold mb-2">Driver Application</h2>
                <p className="text-gray-500 text-sm">
                  Complete the form below to apply as a driver. We'll review your application and get back to you within 48 hours.
                </p>
              </div>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Driver Information</h3>
                    
                    <FormField
                      control={form.control}
                      name="licenseNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Driver's License Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your license number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <UploadBox
                        title="License Photo"
                        description="Front side of your driver's license"
                        icon={<FileText className="h-8 w-8 text-primary" />}
                        uploaded={!!uploadedFiles.licensePhoto}
                        previewUrl={uploadedFiles.licensePhoto}
                        onUpload={() => handleFileUpload('licensePhoto')}
                      />
                      
                      <UploadBox
                        title="Vehicle Photo"
                        description="Clear photo of your vehicle"
                        icon={<CarFront className="h-8 w-8 text-primary" />}
                        uploaded={!!uploadedFiles.vehiclePhoto}
                        previewUrl={uploadedFiles.vehiclePhoto}
                        onUpload={() => handleFileUpload('vehiclePhoto')}
                      />
                      
                      <UploadBox
                        title="ID Document"
                        description="National ID or passport"
                        icon={<AlertCircle className="h-8 w-8 text-primary" />}
                        uploaded={!!uploadedFiles.identityPhoto}
                        previewUrl={uploadedFiles.identityPhoto}
                        onUpload={() => handleFileUpload('identityPhoto')}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Vehicle Information</h3>
                    
                    <FormField
                      control={form.control}
                      name="vehicleType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Vehicle Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select vehicle type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="sedan">Sedan</SelectItem>
                              <SelectItem value="suv">SUV</SelectItem>
                              <SelectItem value="pickup">Pickup</SelectItem>
                              <SelectItem value="minivan">Minivan</SelectItem>
                              <SelectItem value="motorcycle">Motorcycle</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="vehicleModel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Make & Model</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Toyota Corolla" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="vehicleYear"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Year</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. 2015" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="vehicleColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Color</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Silver" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="vehiclePlate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>License Plate</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. BJL 1234" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <FormDescription className="text-amber-600 text-sm mb-4">
                      By submitting this application, you agree to our driver terms and conditions.
                      A background check may be conducted as part of the application process.
                    </FormDescription>
                    
                    <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
            
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-semibold mb-4">Benefits of Driving with Gambia Ride</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>Flexible working hours - drive when it suits you</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>Competitive earnings with weekly payouts</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>Access to a growing customer base across Gambia</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>Driver support team available 7 days a week</span>
                </li>
              </ul>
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

interface UploadBoxProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  uploaded: boolean;
  previewUrl: string | null;
  onUpload: () => void;
}

const UploadBox: React.FC<UploadBoxProps> = ({
  title,
  description,
  icon,
  uploaded,
  previewUrl,
  onUpload,
}) => {
  return (
    <div className="border rounded-lg overflow-hidden">
      {uploaded && previewUrl ? (
        <div className="relative">
          <img 
            src={previewUrl} 
            alt={title} 
            className="w-full h-32 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
            <Button variant="secondary" size="sm" onClick={onUpload}>
              Replace
            </Button>
          </div>
          <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
            <Check className="h-3 w-3" />
          </div>
        </div>
      ) : (
        <div 
          className="h-32 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
          onClick={onUpload}
        >
          {icon}
          <Button variant="ghost" size="sm" className="mt-2">
            <Upload className="h-4 w-4 mr-1" />
            Upload
          </Button>
        </div>
      )}
      <div className="p-3">
        <h4 className="font-medium text-sm">{title}</h4>
        <p className="text-gray-500 text-xs mt-1">{description}</p>
      </div>
    </div>
  );
};

export default BecomeDriver;
