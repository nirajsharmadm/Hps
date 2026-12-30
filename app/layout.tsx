import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'Hind Public School | Website preview',description:'Illustrative website concept for Hind Public School, New Gadaura, Lucknow.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
