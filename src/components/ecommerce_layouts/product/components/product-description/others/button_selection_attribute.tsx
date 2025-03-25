"use client";

import { useState } from "react";
// import { Label } from "@/components/ui/label"
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const sizes = ["S", "M", "L", "XL"];
const colors = [
  { name: "Red", value: "red", className: "bg-red-500" },
  { name: "Blue", value: "blue", className: "bg-blue-500" },
  { name: "Green", value: "green", className: "bg-green-500" },
  { name: "Black", value: "black", className: "bg-black" },
];

export default function ButtonSelectAttribute() {
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0].value);

  return (
    <div className="space-y-6">
      {/* Size Selector */}
      <div>
        <h3 className="text-lg font-semibold">Select Size:</h3>
        <div
          className="flex gap-3 mt-2"
        >
          {sizes.map((size) => (
             <div key={size} className="flex items-center space-x-2">
             <Button className={`cursor-pointer ${selectedSize==size && 'bg-stone-300 hover:bg-stone-300 outline-2'}`} onClick={()=> setSelectedSize(size)} variant={'outline'}>{size}</Button>
           </div>
           
          ))}
        </div>
      </div>

      {/* Color Selector */}
      <div>
        <h3 className="text-lg font-semibold">Select Color:</h3>
        <div
          className="flex gap-3 mt-2"
        >
          {colors.map((color) => (
             <div key={color.value} className="flex items-center space-x-2">
             <Button className={`cursor-pointer  border   ${selectedColor===color.value && 'bg-stone-300 hover:bg-stone-300 outline-2 '}` }  onClick={()=> setSelectedColor(color.value)} variant={'outline'}>{color.name}</Button>
           </div>
           
           
          ))}
        </div>
      </div>

      {/* Selected Output
      <div className="mt-4 p-4 bg-gray-100 rounded-md">
        <p className="text-sm font-medium">
          Selected Size: <span className="font-bold">{selectedSize}</span>
        </p>
        <p className="text-sm font-medium">
          Selected Color:{" "}
          <span className="font-bold capitalize">{selectedColor}</span>
        </p>
      </div> */}
    </div>
  );
}
