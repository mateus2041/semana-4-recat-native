import { Planet } from '../types';

export const planets: Planet[] = [
  {
    id: '1',
    name: 'Mercurio',
    description: 'El planeta más cercano al Sol.',
    distanceFromSun: '57.9 millones km',
    diameter: '4,879 km',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
  },
  {
    id: '2',
    name: 'Venus',
    description: 'El planeta más caliente del sistema solar.',
    distanceFromSun: '108.2 millones km',
    diameter: '12,104 km',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
  },
  {
    id: '3',
    name: 'Tierra',
    description: 'Nuestro hogar.',
    distanceFromSun: '149.6 millones km',
    diameter: '12,742 km',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg',
  },
  {
    id: '4',
    name: 'Marte',
    description: 'El planeta rojo.',
    distanceFromSun: '227.9 millones km',
    diameter: '6,779 km',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
  },
  {
    id: '5',
    name: 'Júpiter',
    description: 'El planeta más grande.',
    distanceFromSun: '778.5 millones km',
    diameter: '139,820 km',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
  },
];
