import React from 'react'
import BannerSlider from '../banner/slider'
import ProductCollections from '../category/grid2'
import Grid3 from '../category/grid3'
import NewArrivalProducts from '../products/new_arrival'
import Offer from '../offer/offer'
import Address from '../address/address'
import { ClientsDiary } from '../testimonial.tsx/clients_diary'

type Props = {}

function ClothingLayout({}: Props) {
  return (
    <>
      <BannerSlider />
      <ProductCollections />
      <Grid3 />
      <NewArrivalProducts />
      <Offer />
      <Address />
      <ClientsDiary />
    </>
  )
}

export default ClothingLayout