
import React from 'react';
import { Car, Users, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from './Button';

interface RideCardProps {
  title: string;
  description: string;
  price: number;
  estimatedTime: string;
  capacity: number;
  isSelected?: boolean;
  onClick?: () => void;
  className?: string;
}

const RideCard: React.FC<RideCardProps> = ({
  title,
  description,
  price,
  estimatedTime,
  capacity,
  isSelected = false,
  onClick,
  className
}) => {
  return (
    <div
      className={cn(
        'glass-card rounded-xl p-4 transition-all duration-200 cursor-pointer',
        isSelected 
          ? 'ring-2 ring-primary border-primary/50 shadow-md transform scale-[1.02]' 
          : 'hover:shadow-md',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <h3 className="font-bold text-lg text-appBlue">{title}</h3>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        </div>
        <div className="text-right">
          <div className="font-bold text-lg text-appBlue">D{price}</div>
          <p className="text-xs text-gray-500">estimated fare</p>
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-gray-600">
            <Clock size={16} className="mr-1" />
            <span className="text-sm">{estimatedTime}</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <Users size={16} className="mr-1" />
            <span className="text-sm">{capacity}</span>
          </div>
        </div>
        
        <Button
          variant={isSelected ? "primary" : "outline"}
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onClick && onClick();
          }}
        >
          {isSelected ? "Selected" : "Select"}
        </Button>
      </div>
    </div>
  );
};

export default RideCard;
