import { useContext } from 'react';
import { OrdensContext } from '@/context/OrdemContext';

export const useOrdens = () => useContext(OrdensContext);