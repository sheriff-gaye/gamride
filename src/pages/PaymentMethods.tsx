
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CreditCard, Smartphone, Plus, Check, Trash2, ArrowLeft } from 'lucide-react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Navbar from '@/components/Navbar';
import { useUser } from '@/contexts/UserContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PaymentMethod } from '@/contexts/UserContext';

const cardSchema = z.object({
  cardNumber: z.string().refine(val => /^\d{16}$/.test(val), {
    message: 'Card number must be 16 digits',
  }),
  expiryDate: z.string().refine(val => /^(0[1-9]|1[0-2])\/\d{2}$/.test(val), {
    message: 'Expiry date must be in MM/YY format',
  }),
  cvv: z.string().refine(val => /^\d{3,4}$/.test(val), {
    message: 'CVV must be 3 or 4 digits',
  }),
  cardholderName: z.string().min(3, 'Cardholder name is required'),
});

const mobileMoneySchema = z.object({
  phoneNumber: z.string().min(7, 'Please enter a valid phone number'),
  provider: z.string().min(1, 'Please select a provider'),
});

type CardFormValues = z.infer<typeof cardSchema>;
type MobileMoneyFormValues = z.infer<typeof mobileMoneySchema>;

const PaymentMethods: React.FC = () => {
  const { user, addPaymentMethod, setDefaultPayment, removePaymentMethod } = useUser();
  const { toast } = useToast();
  const [addingMethod, setAddingMethod] = useState<'card' | 'mobile_money' | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const cardForm = useForm<CardFormValues>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
    },
  });

  const mobileMoneyForm = useForm<MobileMoneyFormValues>({
    resolver: zodResolver(mobileMoneySchema),
    defaultValues: {
      phoneNumber: '',
      provider: '',
    },
  });

  const onCardSubmit = (values: CardFormValues) => {
    // Extract the last 4 digits of card number
    const last4 = values.cardNumber.slice(-4);
    
    // In a real app, you would securely send this to your backend
    addPaymentMethod({
      type: 'card',
      last4,
      cardType: getCardType(values.cardNumber),
      expiryDate: values.expiryDate,
    });
    
    toast({
      title: 'Card added',
      description: 'Your card has been added successfully.',
    });
    
    setDialogOpen(false);
    cardForm.reset();
  };

  const onMobileMoneySubmit = (values: MobileMoneyFormValues) => {
    // Extract the last 4 digits of phone number
    const last4 = values.phoneNumber.slice(-4);
    
    // In a real app, you would verify this with the provider
    addPaymentMethod({
      type: 'mobile_money',
      last4,
    });
    
    toast({
      title: 'Mobile Money added',
      description: 'Your Mobile Money account has been added successfully.',
    });
    
    setDialogOpen(false);
    mobileMoneyForm.reset();
  };
  
  const getCardType = (cardNumber: string): string => {
    // Simple card type detection
    if (cardNumber.startsWith('4')) return 'Visa';
    if (cardNumber.startsWith('5')) return 'Mastercard';
    if (cardNumber.startsWith('3')) return 'American Express';
    return 'Card';
  };
  
  const formatCardNumber = (value: string) => {
    if (!value) return '';
    return value.replace(/[^\d]/g, '');
  };
  
  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^\d]/g, '');
    
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2, 4)}`;
    }
    
    cardForm.setValue('expiryDate', value);
  };
  
  const handleSetDefault = (id: string) => {
    setDefaultPayment(id);
    toast({
      title: 'Default payment updated',
      description: 'Your default payment method has been updated.',
    });
  };
  
  const handleRemove = (id: string) => {
    removePaymentMethod(id);
    toast({
      title: 'Payment method removed',
      description: 'The payment method has been removed from your account.',
    });
  };

  const getPaymentIcon = (method: PaymentMethod) => {
    return method.type === 'card' ? (
      <CreditCard className="h-6 w-6 text-primary" />
    ) : (
      <Smartphone className="h-6 w-6 text-primary" />
    );
  };
  
  const getPaymentLabel = (method: PaymentMethod) => {
    if (method.type === 'card') {
      return `${method.cardType} •••• ${method.last4}`;
    } else {
      return `Mobile Money •••• ${method.last4}`;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white flex flex-col">
      <Navbar title="Payment Methods" />
      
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
            <h1 className="text-2xl md:text-3xl font-bold text-appBlue">Payment Methods</h1>
            <p className="text-gray-500">Manage your payment options for rides</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="glass-card p-6 rounded-xl shadow-lg mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Your Payment Methods</h2>
                
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-1" />
                      Add Method
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Payment Method</DialogTitle>
                      <DialogDescription>
                        Choose the type of payment method you want to add.
                      </DialogDescription>
                    </DialogHeader>
                    
                    {!addingMethod ? (
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <button
                          onClick={() => setAddingMethod('card')}
                          className="flex flex-col items-center justify-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                        >
                          <CreditCard className="h-10 w-10 mb-2 text-primary" />
                          <span className="font-medium">Credit Card</span>
                        </button>
                        
                        <button
                          onClick={() => setAddingMethod('mobile_money')}
                          className="flex flex-col items-center justify-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors"
                        >
                          <Smartphone className="h-10 w-10 mb-2 text-primary" />
                          <span className="font-medium">Mobile Money</span>
                        </button>
                      </div>
                    ) : addingMethod === 'card' ? (
                      <Form {...cardForm}>
                        <form onSubmit={cardForm.handleSubmit(onCardSubmit)} className="space-y-4">
                          <FormField
                            control={cardForm.control}
                            name="cardNumber"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Card Number</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="1234 5678 9012 3456" 
                                    {...field}
                                    onChange={(e) => {
                                      const formattedValue = formatCardNumber(e.target.value);
                                      if (formattedValue.length <= 16) {
                                        field.onChange(formattedValue);
                                      }
                                    }}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <div className="grid grid-cols-2 gap-4">
                            <FormField
                              control={cardForm.control}
                              name="expiryDate"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Expiry Date</FormLabel>
                                  <FormControl>
                                    <Input 
                                      placeholder="MM/YY" 
                                      {...field}
                                      onChange={handleExpiryDateChange}
                                      maxLength={5}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            
                            <FormField
                              control={cardForm.control}
                              name="cvv"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>CVV</FormLabel>
                                  <FormControl>
                                    <Input 
                                      placeholder="123" 
                                      {...field}
                                      maxLength={4}
                                      type="password"
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          
                          <FormField
                            control={cardForm.control}
                            name="cardholderName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Cardholder Name</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="John Doe" 
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <DialogFooter>
                            <Button 
                              variant="outline" 
                              type="button" 
                              onClick={() => setAddingMethod(null)}
                            >
                              Back
                            </Button>
                            <Button type="submit">Add Card</Button>
                          </DialogFooter>
                        </form>
                      </Form>
                    ) : (
                      <Form {...mobileMoneyForm}>
                        <form onSubmit={mobileMoneyForm.handleSubmit(onMobileMoneySubmit)} className="space-y-4">
                          <FormField
                            control={mobileMoneyForm.control}
                            name="provider"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Provider</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select provider" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="qmoney">QMoney</SelectItem>
                                    <SelectItem value="africell">AfriMoney</SelectItem>
                                    <SelectItem value="wave">Wave</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={mobileMoneyForm.control}
                            name="phoneNumber"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="+220 3399710" 
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <DialogFooter>
                            <Button 
                              variant="outline" 
                              type="button" 
                              onClick={() => setAddingMethod(null)}
                            >
                              Back
                            </Button>
                            <Button type="submit">Add Mobile Money</Button>
                          </DialogFooter>
                        </form>
                      </Form>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
              
              {user?.paymentMethods && user.paymentMethods.length > 0 ? (
                <div className="space-y-4">
                  {user.paymentMethods.map((method) => (
                    <div 
                      key={method.id} 
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center">
                        <div className="mr-3">
                          {getPaymentIcon(method)}
                        </div>
                        <div>
                          <p className="font-medium">{getPaymentLabel(method)}</p>
                          {method.expiryDate && (
                            <p className="text-sm text-gray-500">Expires {method.expiryDate}</p>
                          )}
                          {method.isDefault && (
                            <span className="text-xs font-medium text-primary flex items-center mt-1">
                              <Check className="h-3 w-3 mr-1" />
                              Default
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {!method.isDefault && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleSetDefault(method.id)}
                          >
                            Set Default
                          </Button>
                        )}
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleRemove(method.id)}
                          className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CreditCard className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500">You don't have any payment methods yet.</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Add a payment method to easily pay for your rides.
                  </p>
                </div>
              )}
            </div>
            
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-semibold mb-4">Payment Security</h3>
              <p className="text-sm text-gray-500 mb-4">
                Gambia Ride uses secure encryption to protect your payment information.
                Your card details are never stored on our servers and are securely processed.
              </p>
              <div className="border-t pt-4">
                <p className="text-xs text-gray-400">
                  Note: This is a demo application. No real payments are processed, and no actual
                  payment information is stored or transmitted.
                </p>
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

export default PaymentMethods;
