"use client"
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        image: "/product_image/bag.png",
        hoveredImage: "/product_image/electronic.png",
        tag: "new",
    },
    {
        id: 2,
        name: "Smartwatch",
        price: 149.99,
        image: "/product_image/electronic.png",
        hoveredImage: "/product_image/shirt.png",
        discountPercentage: 10, // 10% off
    },
    {
        id: 3,
        name: "Gaming Mouse",
        price: 49.99,
        image: "/product_image/shirt.png",
        hoveredImage: "/product_image/model.png",
        discountPercentage: 15, // 15% off
    },
    {
        id: 4,
        name: "Mechanical Keyboard",
        price: 89.99,
        image: "/product_image/model.png",
        hoveredImage: "/product_image/bag.png",
        tag: "new",
    },
    {
        id: 5,
        name: "4K Monitor",
        price: 299.99,
        image: "/product_image/bag.png",
        hoveredImage: "/product_image/electronic.png",
        discountPercentage: 20, // 20% off
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        price: 79.99,
        image: "/product_image/electronic.png",
        hoveredImage: "/product_image/shirt.png",
    },
    {
        id: 7,
        name: "Portable SSD",
        price: 129.99,
        image: "/product_image/shirt.png",
        hoveredImage: "/product_image/model.png",
        discountPercentage: 5, // 5% off
    },
    {
        id: 8,
        name: "Smartphone",
        price: 699.99,
        image: "/product_image/model.png",
        hoveredImage: "/product_image/bag.png",
        tag: "new",
    },
];


console.log(products);

const sliders = [
    { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
    { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
    { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
    { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
    { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
    { img: products[0]?.image, title: "Escape 1", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", }, { img: products[0]?.hoveredImage, title: "Escape 2", des: "A Symphony of Tranquility. Experience the perfect blend of relaxation and excitement.", },
];

export default function ProductImageSlider2() {
    const [currentSlider, setCurrentSlider] = useState(0);


    return (
        <div className="flex flex-col items-center justify-center gap-3 relative">
            <div className=" image-response w-[300px] h-[400px] transform overflow-hidden  before:bg-black/50  lg:gap-10">
                {sliders.map((slide, index) => {
                    const { img, title, } = slide;
                    return (
                        <div className={`${index === currentSlider ? 'visible opacity-100' : 'invisible opacity-0'}  absolute inset-0 duration-500 ease-linear`} key={`index_${index}`}>
                            <Image
                                src={img}
                                width={640}
                                height={640}
                                alt={title}
                                className={`image-response  w-[350px] h-[350px] object-cover duration-500 ease-linear ${index === currentSlider ? 'scale-100' : 'scale-105'}`}
                            />

                        </div>
                    );
                })}
            </div>
            {/* slider container */}
            <div className=" flex justify-center items-center z-50 absolute -bottom-8    gap-1">
                {sliders.map((slide, idx) => (
                    <p key={`${slide.img}_${idx}`} onClick={() => setCurrentSlider(idx)} className={`rounded-full duration-500 bg-stone-600 cursor-pointer ${currentSlider === idx ? "size-6  -2 -black" : "size-3"} `}></p>

                ))}
            </div>
        </div>
    );
};
