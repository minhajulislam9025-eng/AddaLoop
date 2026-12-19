import type { Room } from './types';

export const rooms: Room[] = [
  { id: 'general', name: 'সাধারণ আড্ডা', description: 'নতুন মানুষের সঙ্গে পরিচিত হোন এবং সাধারণ বিষয়ে কথা বলুন।', category: 'কমিউনিটি', members: 0, accent: 'blue' },
  { id: 'education', name: 'পড়াশোনা', description: 'পড়াশোনা, পরীক্ষা, দক্ষতা ও শেখার বিষয় নিয়ে আলোচনা।', category: 'শিক্ষা', members: 0, accent: 'violet' },
  { id: 'technology', name: 'প্রযুক্তি', description: 'প্রযুক্তি, অ্যাপ, প্রোগ্রামিং ও নতুন উদ্ভাবন।', category: 'টেক', members: 0, accent: 'cyan' },
  { id: 'gaming', name: 'গেমিং', description: 'গেম, কৌশল ও গেমিং কমিউনিটি নিয়ে আলাপ।', category: 'বিনোদন', members: 0, accent: 'orange' },
  { id: 'books', name: 'বই ও সংস্কৃতি', description: 'বই, সিনেমা, সংস্কৃতি ও সৃজনশীলতা।', category: 'সংস্কৃতি', members: 0, accent: 'green' },
  { id: 'hobbies', name: 'শখ ও আগ্রহ', description: 'নিজের আগ্রহের বিষয় নিয়ে সম্মানজনক আলোচনা।', category: 'কমিউনিটি', members: 0, accent: 'pink' },
];
