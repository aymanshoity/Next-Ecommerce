"use client"
import Image from 'next/image';
import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  className = ""
}: {
  images?: Slide[];
  mobileImages?: Slide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
}) => {
  // Default images if none provided
  const defaultImages = [
    { id: 1, src: 'https://via.placeholder.com/800x400/ff6b6b/ffffff?text=Slide+1', alt: 'Slide 1' },
    { id: 2, src: 'https://via.placeholder.com/800x400/4834d4/ffffff?text=Slide+2', alt: 'Slide 2' },
    { id: 3, src: 'https://via.placeholder.com/800x400/00d2d3/ffffff?text=Slide+3', alt: 'Slide 3' },
    { id: 4, src: 'https://via.placeholder.com/800x400/5f27cd/ffffff?text=Slide+4', alt: 'Slide 4' },
    { id: 5, src: 'https://via.placeholder.com/800x400/ff9ff3/ffffff?text=Slide+5', alt: 'Slide 5' }
  ];

  const slides = images.length > 0 ? images : defaultImages;
  const mobileSlides = mobileImages.length > 0 ? mobileImages : defaultImages;
  const totalSlides = slides.length;
  const totalMobileSlides = mobileSlides.length;
  
  // Create extended slides array with clones for seamless loop
  const extendedSlides = [
    slides[totalSlides - 1], // Clone of last slide at beginning
    ...slides,               // Original slides
    slides[0]               // Clone of first slide at end
  ];
  const extendedMobileSlides = [
    mobileImages[totalMobileSlides - 1], // Clone of last slide at beginning
    ...mobileImages,               // Original slides
    mobileImages[0]               // Clone of first slide at end
  ];

  const [currentIndex, setCurrentIndex] = useState(1); // Start at first real slide
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const trackRef = useRef<HTMLDivElement>(null);
  // For timers, use NodeJS.Timeout (for Node) or number (for browser)
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Handle transition end to create seamless loop
  const handleTransitionEnd = useCallback(() => {
    setIsTransitioning(false);
    
    if (currentIndex === 0) {
      // At clone of last slide, jump to real last slide
      setCurrentIndex(totalSlides);
      if (trackRef.current) {
        trackRef.current.style.transition = 'none';
        trackRef.current.style.transform = `translateX(-${totalSlides * 100}%)`;
        // Force reflow
        trackRef.current.offsetHeight;
        trackRef.current.style.transition = 'transform 0.5s ease-in-out';
      }
    } else if (currentIndex === totalSlides + 1) {
      // At clone of first slide, jump to real first slide
      setCurrentIndex(1);
      if (trackRef.current) {
        trackRef.current.style.transition = 'none';
        trackRef.current.style.transform = `translateX(-100%)`;
        // Force reflow
        trackRef.current.offsetHeight;
        trackRef.current.style.transition = 'transform 0.5s ease-in-out';
      }
    }
  }, [currentIndex, totalSlides]);
  // Go to specific slide
  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(index + 1); // Add 1 because of clone at beginning
  }, [isTransitioning]);
  // Next slide
  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev + 1);
  }, [isTransitioning]);
  // Previous slide
  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev - 1);
  }, [isTransitioning]);
  // Auto play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, autoPlayInterval);
    } else {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, nextSlide, autoPlayInterval]);

  // Pause auto play on hover
  const handleMouseEnter = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  const handleMouseLeave = () => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, autoPlayInterval);
    }
  };

  // Get current slide index for indicators
  const getCurrentSlideIndex = () => {
    if (currentIndex === 0) return totalSlides - 1;
    if (currentIndex === totalSlides + 1) return 0;
    return currentIndex - 1;
  };

  // Toggle auto play
  const toggleAutoPlay = () => {
    setIsAutoPlaying(prev => !prev);
  };

  return (
    <div className='w-[85%] mx-auto flex flex-col lg:flex-row gap-5 items-center'>
      <div className={`relative w-[60%]   mx-auto  overflow-hidden  ${className}`}>
      {/* Carousel Container */}
      <div 
        className="relative overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Slides Track */}
        <div
          ref={trackRef}
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedSlides.map((slide, index) => (
            <div
              key={`${slide.id}-${index}`}
              className="min-w-full  hidden md:flex  relative"
            >
              <Image
                width={800}
                height={400}
                priority
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {extendedMobileSlides.map((slide, index) => (
            <div
              key={`${slide?.id}-${index}`}
              className="min-w-full md:hidden  relative"
            >
              <Image
              width={300}
              height={250}
              priority
                src={slide?.src}
                alt={slide?.alt}
                className="w-full h-full object-cover"
              />
       
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        {showArrows && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
              disabled={isTransitioning}
            >
              <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
              disabled={isTransitioning}
            >
              <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Dots Indicators */}
      {/* mobile */}
      {showDots && (
        <div className="absolute bottom-1 lg:hidden  left-1/2 -translate-x-1/2 flex justify-center items-center py-6 space-x-2">
          {mobileSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer duration-300 ${
                getCurrentSlideIndex() === index
                  ? 'bg-orange-300 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              disabled={isTransitioning}
            />
          ))}
        </div>
      )}
      {/* tab+laptop */}
      {showDots && (
        <div className="absolute bottom-1 hidden left-1/2 -translate-x-1/2 md:flex lg:justify-center md:items-center py-6 space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer duration-300 ${
                getCurrentSlideIndex() === index
                  ? 'bg-orange-300 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              disabled={isTransitioning}
            />
          ))}
        </div>
      )}

      
    </div>
    <div className='w-[40%]   mx-auto flex flex-col  gap-5 items-center'>
      <Image
        width={300}
        height={250}
        src='https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-2-copy.jpg'
        alt='Banner Image'
        className='w-full h-auto object-cover rounded-lg shadow-lg' />
      <Image
        width={300}
        height={250}
        src='https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-2-copy.jpg'
        alt='Banner Image'
        className='w-full h-auto object-cover rounded-lg shadow-lg' />
    </div>
    </div>
  );
};

// Example usage component
const TechSlider = () => {
  // Example with custom images
  const customImages = [
    { id: 1, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-2-copy.jpg', alt: 'Mountain Landscape' },
    { id: 2, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-4-copy.jpg', alt: 'Ocean View' },
    { id: 3, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-1-copy.jpg', alt: 'Forest Path' },
    { id: 4, src: 'https://anzaraltd.s3.amazonaws.com/ecommerce/Last-9-3-copy.jpg', alt: 'Desert Sunset' }
  ];
const customMobileImages = [
  {
    id: 1,
    src: 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07466-copy-600x600.jpg',
    alt: 'Bag',
  },
  {
    id: 2,
    src: 'https://shordindu.com.bd/wp-content/uploads/2023/10/THR01730-600x600.jpg',
    alt: 'Model',
  },
  {
    id: 3,
    src: 'https://shordindu.com.bd/wp-content/uploads/2024/02/DSC04948-S-copy-1-600x600.jpg',
    alt: 'Baggy',
  },
  {
    id: 4,
    src: 'https://shordindu.com.bd/wp-content/uploads/2025/05/DSC04873-Edit-600x600.jpg',
    alt: 'Electronics',
  },
  {
    id: 5,
    src: 'https://shordindu.com.bd/wp-content/uploads/2024/03/DSC05251-copy-600x600.jpg',
    alt: 'Clothe',
  },
  {
    id: 6,
    src: 'https://shordindu.com.bd/wp-content/uploads/2024/06/DSC07830-copy-600x600.jpg',
    alt: 'Clothe',
  },
];


  return (
        <TechCarousal
          images={customImages}
          mobileImages={customMobileImages}
          autoPlay={true}
          autoPlayInterval={4000}
          showDots={true}
          showArrows={true}
          className="mb-8"
        />
  );
};

export default BannerSlider;