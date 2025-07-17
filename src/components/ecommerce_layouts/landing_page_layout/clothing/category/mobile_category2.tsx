'use client';
import Image from 'next/image';
import { useState } from 'react';

export default function HorizontalGallery() {
    const sliders = [
        {
            img: 'https://i.ibb.co/07GVJf8/pexels-dhanno-20690516.jpg',
            title: 'Winter'
        },
        {
            img: 'https://i.ibb.co/qFV6HGm8/pexels-dhanno-19281311.jpg',
            title: 'Spring'
        },
        {
            img: 'https://i.ibb.co/N6r82RRq/pexels-dhanno-20407233.jpg',
            title: 'Summer'
        },
        {
            img: 'https://i.ibb.co/nsF87qjD/pexels-dhanno-31874438.jpg',
            title: 'Autumn'
        }
    ];

    const [isOpen, setIsOpen] = useState(1);
    const handleToggle = (idx: any) => setIsOpen((prevIdx) => (prevIdx == idx ? null : idx));

    return (
        <div className="md:hidden flex w-full overflow-x-auto space-x-4 px-4 py-6">
            {sliders.map((slide, idx) => (
                <div
                    onClick={() => handleToggle(idx)}
                    key={idx}
                    className={`relative flex-shrink-0 duration-700 ease-in-out 
                        ${isOpen === idx 
                            ? 'w-[300px] opacity-100 shadow-lg rounded-md' 
                            : 'w-[100px] opacity-70 grayscale'
                        } h-[500px] cursor-pointer`}
                >
                    <Image
                        height={500}
                        width={300}
                        className="block h-full w-full rounded-md object-cover shadow-md"
                        src={slide.img}
                        alt={slide.title}
                    />
                    <div className={`${isOpen === idx ? 'opacity-100' : 'opacity-0'} absolute bottom-0 h-1/2 w-full bg-gradient-to-t from-black to-transparent duration-500`}>
                        <h1 className={`relative text-center text-2xl text-white/80 
                            ${isOpen === idx ? 'top-[150px] opacity-100' : 'top-[200px] opacity-0'} duration-500`}>
                            {slide.title}
                        </h1>
                    </div>
                </div>
            ))}
        </div>
    );
}
