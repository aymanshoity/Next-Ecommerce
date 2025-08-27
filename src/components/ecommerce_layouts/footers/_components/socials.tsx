import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import React from 'react'
import { FooterProps } from './types';
const iconMap: Record<string, React.ReactNode> = {
  Facebook: <Facebook />,
  Linkedin: <Linkedin />,
  Youtube: <Youtube />,
  Instagram: <Instagram />,
};
const Socials: React.FC<FooterProps> = ({ footerData }) => {
  
  // console.log(footerData)
  return (
    <div className="flex items-center">
      
        <div >
        
            <span className="flex flex-row lg:gap-4 md:gap-5  items-center gap-5">
            
                <a key={1} href=""><Facebook /></a>
                <a key={2} href=""><Linkedin /></a>
                <a key={3} href=""><Youtube /></a>
                <a key={4} href=""><Instagram /></a>
            
            </span>


        
        </div>

      
    
    </div>
  )
}

export default Socials