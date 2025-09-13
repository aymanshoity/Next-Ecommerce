// Single Menu Item
export interface MenuItem {
  id: number;
  name: string;
  url: string;
  type: string | null;
  is_mega_menu: boolean;
}

// Footer Menu
export interface FooterMenu {
  id: number;
  name: string;
  menu_items: MenuItem[];
}

// Footer Layout
export interface Layout {
  id: number;
  name: string;
  image: string;
}

// Main Footer Props
export interface FooterProps {
  id: number;
  logo: string;
  description: string;
  address: string;
  map: string;
  email: string;
  contact: string;
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  tiktok: string;
  footer_layout_id: number;
  footer_menu_id: number;
  layout: Layout;
  footer_menu: FooterMenu;
}
