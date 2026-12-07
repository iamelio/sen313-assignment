import type { ImageSourcePropType } from 'react-native';

export type Investment = {
  id: string;
  name: string;
  change: string;
  returns: string;
  period: string;
  image: ImageSourcePropType;
};

const images = {
  windSolar: require('../assets/images/stock-wind-solar.jpg'),
  solarField: require('../assets/images/stock-solar-field.jpg'),
  city: require('../assets/images/active-city.jpg'),
  solarHouse: require('../assets/images/active-solar-house.jpg'),
};

export const stocks: Investment[] = [
  { id: 'stock-1', name: 'Millmando', change: '0.523', returns: '15.8%', period: '3 months', image: images.windSolar },
  { id: 'stock-2', name: 'Millmando', change: '0.267', returns: '7.5%', period: '9 months', image: images.solarField },
  { id: 'stock-3', name: 'Millmando', change: '0.341', returns: '7.9%', period: '6 months', image: images.solarField },
];

export const activeInvestments: Investment[] = [
  { id: 'active-1', name: 'Skyline Solar', change: '0.412', returns: '12.1%', period: '6 months', image: images.city },
  { id: 'active-2', name: 'Rooftop Homes', change: '0.198', returns: '6.4%', period: '12 months', image: images.solarHouse },
  { id: 'active-3', name: 'Millmando', change: '0.267', returns: '7.5%', period: '9 months', image: images.solarField },
];

// Task 1: 1,000 made-up investments for the list performance test.
const names = ['Millmando', 'Skyline Solar', 'Rooftop Homes', 'Delta Wind', 'Volta Grid', 'Sunfield'];
const pictures = [images.windSolar, images.solarField, images.city, images.solarHouse];
const periods = ['3 months', '6 months', '9 months', '12 months'];

export const thousandItems: Investment[] = Array.from({ length: 1000 }, (_, i) => ({
  id: `item-${i + 1}`,
  name: `${names[i % names.length]} #${i + 1}`,
  change: (((i * 37) % 900) / 1000 + 0.1).toFixed(3),
  returns: `${(((i * 13) % 180) / 10 + 2).toFixed(1)}%`,
  period: periods[i % periods.length],
  image: pictures[i % pictures.length],
}));
