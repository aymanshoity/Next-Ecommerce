'use client';
import Image from 'next/image';
import { useState } from 'react';

export default function VerticalGallery2() {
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
    const handleToggle = (idx:any) => setIsOpen((prevIdx) => (prevIdx == idx ? null : idx));
    return (
        <div className="lg:hidden hidden md:flex h-[600px] w-full items-center justify-center gap-4">
            {sliders?.map((slide, idx) => (
                <div
                    onClick={() => handleToggle(idx)}
                    key={idx}
                    className={`${isOpen == idx ? 'w-[300px] opacity-100 shadow-lg rounded-md' : 'md:w-[150px] w-[80px] opacity-70 grayscale'}  relative h-[600px] duration-800 ease-in-out`}
                >
                    <Image height={600} width={300} className="block h-full w-full rounded-md object-cover shadow-md" src={slide?.img} alt="accordion navigate ui" />
                    <div className={`${isOpen == idx ? 'opacity-100' : 'opacity-0'} absolute bottom-0 h-1/2 w-full bg-gradient-to-t from-black to-transparent duration-500 ease-in-out`}>
                        <h1 className={`relative text-center text-2xl text-white/80 ${isOpen == idx ? 'top-[150px] opacity-100' : 'top-[200px] opacity-0'} duration-500 ease-in-out`}>
                            {slide?.title}
                        </h1>
                    </div>
                </div>
            ))}
        </div>
    );
}
