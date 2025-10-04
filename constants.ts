import React from 'react';
import { EventType, FormConfig, CardDetails } from './types';
import { CakeIcon, HeartIcon, BabyIcon, DoveIcon } from './components/icons';

// Fix: Stored icon components instead of rendered elements to avoid JSX in a .ts file, which was causing compilation errors.
export const EVENT_CATEGORIES: { id: EventType; name: string; icon: React.FC }[] = [
  { id: 'birthday', name: 'Birthday', icon: CakeIcon },
  { id: 'wedding', name: 'Wedding', icon: HeartIcon },
  { id: 'babyShower', name: 'Baby Shower', icon: BabyIcon },
  { id: 'funeral', name: 'Condolence', icon: DoveIcon },
];

export const FORM_CONFIGS: FormConfig = {
  birthday: [
    { id: 'title', label: "Who's Birthday Is It?", placeholder: "e.g., John's 30th Birthday", type: 'text', required: true },
    { id: 'date', label: 'Date of Event', placeholder: 'Select a date', type: 'date', required: true },
    { id: 'venue', label: 'Venue', placeholder: 'e.g., The Grand Ballroom', type: 'text', required: true },
    { id: 'message', label: 'Special Message', placeholder: 'Join us for a celebration!', type: 'textarea', required: false },
  ],
  wedding: [
    { id: 'title', label: 'Couple\'s Names', placeholder: 'e.g., Jessica & Tom', type: 'text', required: true },
    { id: 'date', label: 'Wedding Date', placeholder: 'Select a date', type: 'date', required: true },
    { id: 'venue', label: 'Venue', placeholder: 'e.g., Sunnyvale Gardens', type: 'text', required: true },
    { id: 'message', label: 'Invitation Message', placeholder: 'Request the honor of your presence...', type: 'textarea', required: true },
  ],
  babyShower: [
    { id: 'title', label: 'Honoring', placeholder: 'e.g., Baby Smith', type: 'text', required: true },
    { id: 'date', label: 'Shower Date', placeholder: 'Select a date', type: 'date', required: true },
    { id: 'venue', label: 'Location', placeholder: 'e.g., 123 Main St, Anytown', type: 'text', required: true },
    { id: 'message', label: 'Details & RSVP', placeholder: 'Join us for games, gifts, and fun!', type: 'textarea', required: false },
  ],
  funeral: [
    { id: 'title', label: 'In Loving Memory Of', placeholder: 'e.g., Jane Doe', type: 'text', required: true },
    { id: 'date', label: 'Date of Service', placeholder: 'Select a date', type: 'date', required: true },
    { id: 'venue', label: 'Location of Service', placeholder: 'e.g., St. Peter\'s Church', type: 'text', required: true },
    { id: 'message', label: 'A memorial service to celebrate a life well-lived.', placeholder: 'A memorial service to celebrate a life well-lived.', type: 'textarea', required: false },
  ],
};

export const SAMPLE_DATA: { [key in EventType]: CardDetails } = {
  birthday: {
    title: "Amelia's 30th",
    date: '2024-10-26',
    venue: 'The Starlight Lounge',
    message: 'Join us for a night of sparkle and celebration!',
  },
  wedding: {
    title: 'Olivia & Liam',
    date: '2025-06-14',
    venue: 'The Evergreen Gardens',
    message: 'Invite you to celebrate their wedding day.',
  },
  babyShower: {
    title: 'Welcome Baby Hale',
    date: '2024-11-09',
    venue: '123 Meadow Lane',
    message: 'A little one is on the way! Please join us.',
  },
  funeral: {
    title: 'In Memory of James',
    date: '2024-09-15',
    venue: 'Grace Chapel',
    message: 'A celebration of a life wonderfully lived.',
  },
};