import { ItalicIcon } from '@heroicons/react/24/outline';
import { Inter, Italiana } from 'next/font/google';
import { Lusitana } from 'next/font/google';
 
export const inter = Inter({ subsets: ['latin'] ,style: ['italic'],weight: ['800']});
export const lusitana = Lusitana({ subsets: ['latin'],weight: ['400', '700']});