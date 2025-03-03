import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function MobileMenu() {
  return (
    <Sheet>
      {/* Custom Trigger */}
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>

      {/* Sidebar Content */}
      <SheetContent side="left" className="w-[250px]">
        {/* <nav className="flex flex-col space-y-2 p-4">
          <a href="#" className="text-lg font-medium">Home</a>
          <a href="#" className="text-lg font-medium">Profile</a>
          <a href="#" className="text-lg font-medium">Settings</a>
        </nav> */}
      </SheetContent>
    </Sheet>
  );
}
