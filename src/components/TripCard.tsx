import React from 'react';
import { Trip } from '../data/trips';
import { StayCard } from './StayCard';

interface TripCardProps {
  trip: Trip;
}

export const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  return <StayCard trip={trip} visible={true} />;
};
