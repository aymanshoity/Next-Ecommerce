import React, { useState, useRef, useEffect } from 'react';

interface ImageData {
  id: number;
  product_id: number;
  attribute_variation_id: number;
  image: string;
  key: string;
  is_cover: boolean;
}

interface ClassicProductImageSliderProps {
  imageData?: ImageData[];
  selectedVariationId?: number | null | { [key: string]: number };
}

const ProductImageSlider = ({ imageData, selectedVariationId = null }: ClassicProductImageSliderProps) => {
  // Default to your sample data if no imageData is provided
  const defaultImageData = [
    {
        "id": 17,
        "product_id": 3,
        "attribute_variation_id": 9,
        "image": "https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/ff2269a9-017c-4769-8ae9-e73b0fd81807-57db6074-4da4-4712-b32d-9fa8b28737a2.jpg",
        "key": "products/ff2269a9-017c-4769-8ae9-e73b0fd81807-57db6074-4da4-4712-b32d-9fa8b28737a2.jpg",
        "is_cover": false
    },
    {
        "id": 18,
        "product_id": 3,
        "attribute_variation_id": 9,
        "image": "https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/1143cd2b-8ab8-4468-a985-c2f8248c232c-f978d0f5-8124-467a-bcfc-79e2cd887677.jpg",
        "key": "products/1143cd2b-8ab8-4468-a985-c2f8248c232c-f978d0f5-8124-467a-bcfc-79e2cd887677.jpg",
        "is_cover": false
    },
    {
        "id": 19,
        "product_id": 3,
        "attribute_variation_id": 9,
        "image": "https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/900195e6-1d10-4bd2-b7ee-90ab6deb7e86-e5198635-8159-443c-93cc-a88667a595b4.jpg",
        "key": "products/900195e6-1d10-4bd2-b7ee-90ab6deb7e86-e5198635-8159-443c-93cc-a88667a595b4.jpg",
        "is_cover": false
    },
    {
        "id": 20,
        "product_id": 3,
        "attribute_variation_id": 9,
        "image": "https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/07d575ef-6557-4afd-b40c-0970c2b499ff-0bbe6d0b-3dc6-4a68-b085-de610c0ab381.jpg",
        "key": "products/07d575ef-6557-4afd-b40c-0970c2b499ff-0bbe6d0b-3dc6-4a68-b085-de610c0ab381.jpg",
        "is_cover": false
    },
    {
        "id": 3,
        "product_id": 3,
        "attribute_variation_id": 21,
        "image": "https://icthub-ecommerce.s3.amazonaws.com/products/5907260f-cbf6-4ee6-91cc-f126f2694510-f9e9cb86-1287-4d24-8183-dd3303bdddd2.jpg",
        "key": "products/5907260f-cbf6-4ee6-91cc-f126f2694510-f9e9cb86-1287-4d24-8183-dd3303bdddd2.jpg",
        "is_cover": true
    },
    {
        "id": 4,
        "product_id": 3,
        "attribute_variation_id": 21,
        "image": "https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/189e825e-6f93-4377-ba4c-81ac6e98fde2-fac5cf94-87ba-4be6-8ed7-18784e76eea8.jpg",
        "key": "products/189e825e-6f93-4377-ba4c-81ac6e98fde2-fac5cf94-87ba-4be6-8ed7-18784e76eea8.jpg",
        "is_cover": false
    },
    {
        "id": 6,
        "product_id": 3,
        "attribute_variation_id": 21,
        "image": "https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/d78d1acf-3282-4c69-893a-753e49388220-a5ad5021-935c-4930-ba86-e6454cb71c7c.jpg",
        "key": "products/d78d1acf-3282-4c69-893a-753e49388220-a5ad5021-935c-4930-ba86-e6454cb71c7c.jpg",
        "is_cover": false
    },
    {
        "id": 5,
        "product_id": 3,
        "attribute_variation_id": 21,
        "image": "https://icthub-ecommerce.s3.ap-southeast-1.amazonaws.com/products/18ee327b-f747-4466-82f9-d14d36bc2352-dc78d432-9609-459f-a9f0-cd0ddccb25c2.jpg",
        "key": "products/18ee327b-f747-4466-82f9-d14d36bc2352-dc78d432-9609-459f-a9f0-cd0ddccb25c2.jpg",
        "is_cover": false
    }
  ];

  const actualImageData = imageData || defaultImageData;

  // Helper function to get selected variation IDs
  const getSelectedVariationIds = () => {
    if (!selectedVariationId) return [];
    
    if (typeof selectedVariationId === 'number') {
      return [selectedVariationId];
    }
    
    if (typeof selectedVariationId === 'object') {
      return Object.values(selectedVariationId);
    }
    
    return [];
  };

  // Filter and sort images based on variation and cover image
  const getFilteredImages = () => {
    let filteredImages = [...actualImageData];
    const variationIds = getSelectedVariationIds();
    
    // If specific variations are selected, filter by those variations
    if (variationIds.length > 0) {
      filteredImages = filteredImages.filter(img => 
        variationIds.includes(img.attribute_variation_id)
      );
    }
    
    // If no images match the selected variations, show all images
    if(filteredImages.length === 0) {
      filteredImages = [...actualImageData];
    }
    // Sort images: cover image first, then by id
    filteredImages.sort((a, b) => {
      if (a.is_cover && !b.is_cover) return -1;
      if (!a.is_cover && b.is_cover) return 1;
      return a.id - b.id;
    });


    

    // alert(filteredImages.length)
    
    return filteredImages.map(img => img.image);
  };

  const images = getFilteredImages();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLImageElement | null>(null);
  const thumbnailContainerRef = useRef<HTMLDivElement | null>(null);
  const verticalThumbnailContainerRef = useRef<HTMLDivElement | null>(null);

  const maxVisibleThumbnails = 4;

  // Reset selected image when images change
  useEffect(() => {
    setSelectedImage(0);
  }, [selectedVariationId]);

  // Auto-center selected thumbnail (for both mobile horizontal and desktop vertical)
  useEffect(() => {
    // Mobile horizontal scrolling
    if (thumbnailContainerRef.current && images.length > 0) {
      const container = thumbnailContainerRef.current;
      const selectedThumbnail = container.children[selectedImage] as HTMLElement;
      
      if (selectedThumbnail) {
        const containerRect = container.getBoundingClientRect();
        const thumbnailRect = selectedThumbnail.getBoundingClientRect();
        
        // Calculate scroll position to center the selected thumbnail
        const scrollPosition = selectedThumbnail.offsetLeft - (containerRect.width / 2) + (thumbnailRect.width / 2);
        
        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }
    }

    // Desktop/tablet vertical scrolling
    if (verticalThumbnailContainerRef.current && images.length > 0) {
      const container = verticalThumbnailContainerRef.current;
      const selectedThumbnail = container.children[selectedImage] as HTMLElement;
      
      if (selectedThumbnail) {
        const containerRect = container.getBoundingClientRect();
        const thumbnailRect = selectedThumbnail.getBoundingClientRect();
        
        // Calculate scroll position to center the selected thumbnail vertically
        const scrollPosition = selectedThumbnail.offsetTop - (containerRect.height / 2) + (thumbnailRect.height / 2);
        
        container.scrollTo({
          top: scrollPosition,
          behavior: 'smooth'
        });
      }
    }
  }, [selectedImage, images.length]);

  const handleMouseMove = (e: any) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
  };

  // Handle image selection
  const handleImageSelect = (index: any) => {
    setSelectedImage(index);
  };

  // Handle navigation arrows
  const handlePrevImage = () => {
    if (selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  const handleNextImage = () => {
    if (selectedImage < images.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
  };

  // If no images available, show placeholder
  if (images.length === 0) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 max-w-4xl mx-auto p-4">
        <div className="order-2 sm:order-1 sm:w-24">
          <div className="w-20 h-20 sm:h-24 border-2 border-gray-200 rounded bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400 text-xs">No Image</span>
          </div>
        </div>
        <div className="flex-1 relative order-1 sm:order-2">
          <div className="w-full h-96 md:h-[500px] lg:h-[600px] border border-gray-200 rounded-lg bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400">No images available</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 max-w-4xl mx-auto">
      {/* Thumbnail Section - Left on all devices except mobile */}
      <div className="order-2 sm:order-1 sm:w-24">
        {/* All devices except mobile: Vertical thumbnails */}
        <div 
          ref={verticalThumbnailContainerRef}
          className="hidden sm:flex flex-col gap-4 h-96 md:h-[500px] lg:h-[600px] overflow-y-auto scrollbar-hide pr-2" 
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => handleImageSelect(index)}
              className={`relative w-24 h-32 flex-shrink-0 overflow-hidden transition-all duration-300 ${
                selectedImage === index
                  ? 'border-blue-500 border-2'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <img
                src={image}
                alt={`Product view ${index + 1}`}
                className={`w-full h-full object-cover transition-all duration-300 ${
                  selectedImage === index ? 'scale-105' : 'scale-100'
                }`}
              />
              {/* Selected indicator */}
              {selectedImage === index && (
                <div className="absolute inset-0 bg-opacity-10 flex items-center justify-center">
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Mobile only: Horizontal thumbnails at bottom */}
        <div className="sm:hidden">
          <div 
            ref={thumbnailContainerRef}
            className="flex gap-2 overflow-x-auto scrollbar-hide px-2 py-1"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => handleImageSelect(index)}
                className={`relative flex-shrink-0 w-16 h-20 border-2 rounded overflow-hidden transition-all duration-300
                 ${
                  selectedImage === index
                    ? 'border-blue-500 shadow-md ring-2 ring-blue-200'
                    : 'border-gray-200 hover:border-gray-300'
                }
                `}
              >
                <img
                  src={image}
                  alt={`Product view ${index + 1}`}
                  className={`w-full h-full object-cover transition-all duration-300 ${
                    selectedImage === index ? 'scale-105' : 'scale-100'
                  }`}
                />
                {/* Selected indicator */}
                {selectedImage === index && (
                  <div className="absolute inset-0  bg-opacity-10 flex items-center justify-center">
                    
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Image */}
      <div className="flex-1 relative order-1 sm:order-2">
        <div 
          className="relative w-full border border-gray-200 overflow-hidden bg-white cursor-zoom-in"
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <img
            ref={imageRef}
            src={images[selectedImage]}
            alt={`Product view ${selectedImage + 1}`}
            className={`w-full h-full object-cover transition-transform duration-200 ${
              isZoomed ? 'scale-150' : 'scale-100'
            }`}
            style={{
              transformOrigin: isZoomed ? `${mousePosition.x}% ${mousePosition.y}%` : 'center'
            }}
          />
          
          {/* Zoom indicator */}
          {/* {isZoomed && (
            <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
              Zoom: 150%
            </div>
          )} */}
        </div>

        {/* Image counter */}
        <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded text-sm">
          {selectedImage + 1} / {images.length}
        </div>

        {/* Navigation arrows for main image */}
        {selectedImage > 0 && (
          <button
            onClick={handlePrevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 hover:bg-white hover:bg-opacity-100 p-2 rounded-full hover:shadow-lg transition-all duration-200"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        
        {selectedImage < images.length - 1 && (
          <button
            onClick={handleNextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 hover:bg-white hover:bg-opacity-100 p-2 rounded-full hover:shadow-lg transition-all duration-200"
          >
            <svg className="w-7 h-7 " fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};



export default ProductImageSlider;