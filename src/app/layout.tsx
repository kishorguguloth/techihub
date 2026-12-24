import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Techihub — A World Beyond the Screen', description: 'Explore a living virtual city.' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
