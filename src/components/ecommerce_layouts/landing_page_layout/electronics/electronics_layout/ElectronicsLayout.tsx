import React from 'react'
import TechSlider from '../banner/slider'
import TechServices from '../services/services'
import TechCategory from '../category/category'
import TechLocation from '../location/location'
import TechOffer from '../offer/offer'
import TechProducts from '../products/products'
import TechImageGrid from '../banner/grid'
import SellingProducts from '../sale/sellingProducts'


type Props = {}

function ElectronicsLayout({}: Props) {
  return (
    <>
     <TechSlider />
      <TechServices />
      <TechCategory />
      <TechLocation/>
      <TechOffer/>
      <TechProducts />
      
      <TechImageGrid/>
      <SellingProducts/>
    </>
  )
}

export default ElectronicsLayout