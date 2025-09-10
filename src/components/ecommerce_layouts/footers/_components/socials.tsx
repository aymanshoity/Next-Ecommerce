import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import React from 'react'
import { FooterProps } from './types';
const iconMap: Record<string, React.ReactNode> = {
  Facebook: <Facebook />,
  Linkedin: <Linkedin />,
  Youtube: <Youtube />,
  Instagram: <Instagram />,
};
interface FooterDataProps {
  footerData: FooterProps; // single footer item
}
const Socials: React.FC<FooterDataProps> = ({ footerData }) => {
  
  // console.log(footerData)
  return (
    <div className="flex items-center">
      
        <div >
        
            <span className="flex flex-row lg:gap-4 md:gap-5  items-center gap-5">
            
                <a key={1} href={footerData?.facebook}><Facebook /></a>
                <a key={2} href={footerData?.linkedin}><Linkedin /></a>
                <a key={3} href={footerData?.twitter}><Youtube /></a>
                <a key={4} href={footerData?.instagram}><Instagram /></a>
            
            </span>


        
        </div>

      
    
    </div>
  )
}

export default Socials