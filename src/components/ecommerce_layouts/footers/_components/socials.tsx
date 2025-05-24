import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import React from 'react'

type FooterProps = {
  footerData: {
    type: string;
    [key: string]: any;
  }[];
};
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
      {footerData.map((section, index) => (
        <div key={index}>
          {section.type === 'socialLinks' && (
            <span className="flex flex-row lg:gap-4 md:gap-5  items-center gap-5">
              {section?.links?.map((link: any, idx: number) => (
                <a key={idx} href={link.url}>{iconMap[link.name] ?? link.name}</a>
              ))}
            </span>


          )}
        </div>

      )
      )}
    
    </div>
  )
}

export default Socials