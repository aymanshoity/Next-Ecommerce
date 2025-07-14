"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef, useCallback } from "react";

type Slide = {
  id: number | string;
  src: string;
  alt: string;
};

const TechCarousal = ({
  images = [],
  mobileImages = [],
  autoPlay = true,
  autoPlayInterval = 3000,
  showDots = true,
  showArrows = true,
  className = "",
}: {
  images?: Slide[];
  mobileImages?: Slide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
}) => {
  const defaultImages: Slide[] = [
    { id: 1, src: "https://via.placeholder.com/800x400/ff6b6b/ffffff?text=Slide+1", alt: "Slide 1" },
    { id: 2, src: "https://via.placeholder.com/800x400/4834d4/ffffff?text=Slide+2", alt: "Slide 2" },
    { id: 3, src: "https://via.placeholder.com/800x400/00d2d3/ffffff?text=Slide+3", alt: "Slide 3" },
  ];

  const slides = images.length ? images : defaultImages;
  const mobileSlides = mobileImages.length ? mobileImages : defaultImages;
  const [isMobile, setIsMobile] = useState(false)
  const totalSlides = slides.length;
  const totalMobileSlides = mobileSlides.length;
  useEffect(() => {
    const isUpdateIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    }
    isUpdateIsMobile();
    window.addEventListener('resize', isUpdateIsMobile);
    return () => {
      window.removeEventListener('resize', isUpdateIsMobile);
    }
  }, [])
  const extendedSlides = [
    slides[totalSlides - 1],
    ...slides,
    slides[0],
  ];
  const extendedMobileSlides = [
    mobileSlides[totalMobileSlides - 1],
    ...mobileSlides,
    mobileSlides[0],
  ];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // const handleTransitionEnd = useCallback(() => {
  //   setIsTransitioning(false);
  //   if (!trackRef.current) return;

  //   if (currentIndex === 0) {
  //     setCurrentIndex(slides.length);
  //     trackRef.current.style.transition = "none";
  //     trackRef.current.style.transform = `translateX(-${slides.length * 100}%)`;
  //     trackRef.current.offsetHeight;
  //     trackRef.current.style.transition = "transform 0.5s ease-in-out";
  //   } else if (currentIndex === slides.length + 1) {
  //     setCurrentIndex(1);
  //     trackRef.current.style.transition = "none";
  //     trackRef.current.style.transform = `translateX(-100%)`;
  //     trackRef.current.offsetHeight;
  //     trackRef.current.style.transition = "transform 0.5s ease-in-out";
  //   }
  // }, [currentIndex, slides.length]);
const handleTransitionEnd = useCallback(() => {
  if (!trackRef.current) return;

  setIsTransitioning(false);

  const isAtFakeLast = currentIndex === 0;
  const isAtFakeFirst = currentIndex === slides.length + 1;

  if (isAtFakeLast || isAtFakeFirst) {
    const newIndex = isAtFakeLast ? slides.length : 1;
    const offset = isAtFakeLast ? slides.length * 100 : 100;

    // Disable transition, jump to real slide
    trackRef.current.style.transition = "none";
    trackRef.current.style.transform = `translateX(-${offset}%)`;

    // Force layout recalculation before re-enabling transition
    requestAnimationFrame(() => {
      setCurrentIndex(newIndex);
      requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.style.transition = "transform 0.5s ease-in-out";
        }
      });
    });
  }
}, [currentIndex, slides.length]);

  const goToSlide = useCallback((index: number) => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex(index + 1);
    }
  }, [isTransitioning,currentIndex]);

  const nextSlide = useCallback(() => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
    }
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev - 1);
    }
  }, [isTransitioning]);

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(nextSlide, autoPlayInterval);
    }

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, nextSlide, autoPlayInterval]);

  const handleMouseEnter = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };

  const handleMouseLeave = () => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(nextSlide, autoPlayInterval);
    }
  };

  const getCurrentSlideIndex = () => {
    if (currentIndex === 0) return slides.length - 1;
    if (currentIndex === slides.length + 1) return 0;
    return currentIndex - 1;
  };


  return (
    <div className="container-ecommerce my-10 mx-auto lg:h-[450px]  flex flex-col lg:flex-row gap-5 items-start ">
      <div className={`relative lg:w-[70%] border rounded-md overflow-hidden ${className}`}>
        <div
          className="relative overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Desktop/Tablet Carousel */}
          <div 
            ref={trackRef}
            className="hidden md:flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedSlides.map((slide, index) => (
              <div key={`desktop-${slide.id}-${index}`} className="min-w-full h-full">
                <Image
                  width={800}
                  height={450}
                  priority
                  src={slide.src}
                  alt={slide.alt} 
                  className="h-[450px] w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div
            className="flex md:hidden transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {extendedMobileSlides.map((slide, index) => (
              <div key={`mobile-${slide.id}-${index}`} className="min-w-full relative">
                <Image
                  width={300}
                  height={300}
                  priority
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Arrows */}
          {showArrows && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer bg-transparent bg-opacity-90 hover:bg-opacity-100 rounded-full md:p-3 p-2  transition-all duration-300 hover:scale-110 z-10"
                disabled={isTransitioning}
              >
                <svg className="md:w-6 md:h-6 w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer bg-transparent bg-opacity-90 hover:bg-opacity-100 rounded-full md:p-3 p-2  transition-all duration-300 hover:scale-110 z-10"
                disabled={isTransitioning}
              >
                <svg className="md:w-6 md:h-6 w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Dots */}
          {showDots && (
            <div className="absolute md:bottom-1 bottom-0.5 left-1/2 -translate-x-1/2 flex justify-center items-center md:py-6 py-3 space-x-2">
              {(isMobile ? mobileSlides : slides).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`md:w-2 md:h-2 w-1 h-1 rounded-full transition-all cursor-pointer duration-300 ${getCurrentSlideIndex() === index
                      ? "bg-orange-300 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  disabled={isTransitioning}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Side Banner */}
      <div className="lg:w-[30%]  w-full h-full mx-auto flex lg:flex-col flex-row  gap-5 items-start">
        <div className="w-full h-1/2 rounded-md relative overflow-hidden">
          <Image
            src="https://i.ibb.co/4ZwhdJQ9/2-ed372b72-6c4c-46bd-8d9f-d4788b2f22f6-635-X700-crop-center.webp"
            alt="Image 1"
            width={300}
            height={250}
            className="w-full lg:h-[250px] md:h-[200px] h-[150px] "
            priority
          />
        </div>
        <div className="w-full h-1/2 rounded-md  relative overflow-hidden ">
          <Image
            src="https://i.ibb.co/vC6g88Ks/2-3482644a-08ce-465f-8507-19ae00b90d4e-635-X700-crop-center.webp"
            alt="Image 2"
            width={300}
            height={250}
            className="w-full lg:h-[250px] md:h-[200px] h-[150px]   "
            priority
          />
        </div>

      </div>
    </div>
  );
};

const TechSlider = () => {
  const customImages = [
    { id: 1, src: "https://i.ibb.co/W4gCbrB8/notice-banner-new-jun-982x500.webp", alt: "Mountain Landscape" },
    { id: 2, src: "https://i.ibb.co/bxKF6fd/antec-power-supply-offer-982x500.webp", alt: "Ocean View" },
    { id: 3, src: "https://i.ibb.co/Y7xcRHz2/25-05-25a-msi-brand-week-web-banner-982x500.webp", alt: "Forest Path" },
    { id: 4, src: "https://i.ibb.co/rRZtDfYm/eid-home-banner-new-offer-982x500.webp", alt: "Desert Sunset" },
  ];

  const customMobileImages = [
    { id: 1, src: "https://i.ibb.co/W4gCbrB8/notice-banner-new-jun-982x500.webp", alt: "Mountain Landscape" },
    { id: 2, src: "https://i.ibb.co/bxKF6fd/antec-power-supply-offer-982x500.webp", alt: "Ocean View" },
    { id: 3, src: "https://i.ibb.co/Y7xcRHz2/25-05-25a-msi-brand-week-web-banner-982x500.webp", alt: "Forest Path" },
    { id: 4, src: "https://i.ibb.co/rRZtDfYm/eid-home-banner-new-offer-982x500.webp", alt: "Desert Sunset" },
  ];








  return (
    <TechCarousal
      images={customImages}
      mobileImages={customMobileImages}
      autoPlay={true}
      autoPlayInterval={4000}
      showDots={true}
      showArrows={true}
    />
  );
};

export default TechSlider;
