type MenuItem = {
  id: number;
  name: string;
  url: string;
  type: string;
  is_mega_menu: boolean;
  children?: MenuItem[];
};

export type MenuProps = {
  navMenu: MenuItem[],
  sidebarMenu: MenuItem[],
};