export type FooterProps = {
  footerData:  {
   name: string;
    value: string;
    path: string;
    icon: string;
    is_active: boolean;
    menuType:string;
    children: {
      title: string;
      value: string;
      icon: string;
      is_active: boolean
      path: string;
      children: any[]; // or same structure recursively if you want to be strict
    }[];
  }[],
};