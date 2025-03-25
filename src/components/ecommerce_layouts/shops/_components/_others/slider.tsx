import Image from "next/image";
import {  useState } from "react";
interface Item {
  image: string;
  hoveredImage: string;
}

interface ProductProps {
  item: Item;
}
export const ImageSlider = ({ item }: ProductProps) => {
  const [currentSlider, setCurrentSlider] = useState(0);
  const sliders = [{img: item?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.",}, {img: item?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.",}, ];
  // if you don't want to change the slider automatically then you can just remove the useEffect
  // useEffect(() => {
  //   const intervalId = setInterval(() => setCurrentSlider(currentSlider === sliders.length - 1 ? 0 : currentSlider + 1), 5000);
  //   return () => clearInterval(intervalId);
  // }, [currentSlider]);

  return (
        <>
            <div className="w-[250px] md:w-[350px] lg:w-[400px] h-[420px] flex flex-col items-center justify-end gap-5 lg:gap-10 bg-cover bg-center before:absolute before:bg-black/30 before:inset-0 transform duration-1000 ease-linear"
                style={{ backgroundImage: `url(${sliders[currentSlider].img})` }}>
                {/* text container here */}
                <div className="drop-shadow-lg text-white text-center px-5 ">
                    <h1 className="text-sm  font-semibold mb-3">{sliders[currentSlider].title}</h1>
                    <p className="text-xs mb-4">{sliders[currentSlider].des}</p>
                </div>
            </div>
            {/* slider container */}
            <div className="flex flex-row justify-start items-center gap-3 p-2">
                {/* sliders */}
                {sliders.map((slide, inx) => (
                    <Image width={50} height={30} onClick={() => setCurrentSlider(inx)} key={inx}
                        src={slide.img} className={` ${currentSlider === inx ? 'border-1 border-black p-px' : ''}  cursor-pointer`}
                        alt={slide.title}/>
                ))}
            </div>
        </>
  )};
