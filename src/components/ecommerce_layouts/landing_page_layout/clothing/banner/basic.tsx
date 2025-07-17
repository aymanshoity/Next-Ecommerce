import React from 'react'

type Props = {}

function BannerBasic({ }: Props) {
  return (

    <div className='container-ecommerce  my-20'>
      <div className="relative w-full pb-[56.25%]  overflow-hidden">
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src="https://www.youtube.com/embed/eNBg8ll0Ujs?autoplay=1&loop=1&playlist=eNBg8ll0Ujs&controls=0&modestbranding=1&rel=0&showinfo=0&disablekb=1&fs=0"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
        


      </div>
    </div>


  )
}

export default BannerBasic