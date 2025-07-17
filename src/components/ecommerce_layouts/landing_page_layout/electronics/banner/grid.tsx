import Image from "next/image"


function TechImageGrid() {
   const category = [
      { category_id: 1, category_image: '/electronic_product_icons/bannerSlider1.png', category_name: 'Bag' },
      { category_id: 2, category_image: '/electronic_product_icons/offer4.png', category_name: 'Model' },
      { category_id: 3, category_image: '/electronic_product_icons/bannerSlider2.png', category_name: 'Model' },
      { category_id: 4, category_image: '/electronic_product_icons/offer1.png', category_name: 'Model' },

   ]
   return (
      <div className='container-ecommerce my-20'>
         <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
            {
               category?.map(item => (
                  <Image style={{ width: '100%' }}
                     key={item.category_id}
                     width={500}
                     height={350}
                     className={` rounded-md h-[350px] ${(item?.category_id == 1 || item?.category_id == 4) && 'lg:col-span-2' }`}
                     src={item.category_image}
                     alt={item.category_name}
                  />
               ))
            }
         </div>
        
      </div>
   )
}

export default TechImageGrid