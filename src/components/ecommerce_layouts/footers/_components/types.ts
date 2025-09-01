export type FooterProps = {
  footerData: {
    id: number;
    name: string;
    url: string;
    type: string;
    is_mega_menu?: boolean;
    children: {
      id: number;
      name: string;
      url: string;
      type: string;
      is_mega_menu?: boolean;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[],
};