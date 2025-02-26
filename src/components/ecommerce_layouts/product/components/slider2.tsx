import Image from "next/image";
import React from "react";
import Slider from "react-slick";
interface ProductProps {
   item: object
}
function ImageSlider({ item }: ProductProps) {
  const settings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    waitForAnimate: false
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
        <Image height={350} width={250} src={item?.image} alt='image1' /> 
        </div>
        <div>
        <Image height={350} width={250} src={item?.hoveredImage} alt='image1' /> 
        </div>
        
      </Slider>
    </div>
  );
}

export default ImageSlider;
