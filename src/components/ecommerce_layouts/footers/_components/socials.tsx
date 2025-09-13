import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

// Define the TikTok icon component since it's not available in lucide-react
const TikTok = () => (
  <svg 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.528V6.79a4.831 4.831 0 0 1-3.77-1.104l-.001-.001z" />
  </svg>
);

// Define types
interface FooterProps {
  facebook?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
  instagram?: string;
  tiktok?: string;
}

interface FooterDataProps {
  footerData: FooterProps;
}

// Icon mapping
const iconMap: Record<string, React.ReactNode> = {
  Facebook: <Facebook />,
  Linkedin: <Linkedin />,
  Youtube: <Youtube />,
  Instagram: <Instagram />,
  Twitter: <Twitter />,
  Tiktok: <TikTok />,
};

const Socials: React.FC<FooterDataProps> = ({ footerData }) => {
  // Create an array of social media links that exist
  const socialLinks = [
    { name: 'Facebook', url: footerData?.facebook },
    { name: 'Linkedin', url: footerData?.linkedin },
    { name: 'Twitter', url: footerData?.twitter },
    { name: 'Youtube', url: footerData?.youtube },
    { name: 'Instagram', url: footerData?.instagram },
    { name: 'Tiktok', url: footerData?.tiktok },
  ].filter(link => link.url); // Filter out undefined URLs

  return (
    <div className="flex items-center">
      <div>
        <span className="flex flex-row lg:gap-4 md:gap-5 items-center gap-5">
          {socialLinks.map((link, index) => (
            <a 
              key={index} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
              aria-label={link.name}
            >
              {iconMap[link.name]}
            </a>
          ))}
        </span>
      </div>
    </div>
  );
};

export default Socials;