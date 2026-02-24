'use client'
import React from 'react'
import Image from 'next/image'
import "../app/globals.css"


function Explorebtn() {
  return (
   <button
  type="button"
  id="explore-btn"
  className="mt-7 mx-auto"
  onClick={() => console.log('Explore button clicked')}
>
  <a href="#events" className="flex items-center gap-2">
    Explore Events
    <Image
      src="/icons/arrow-down.svg"
      alt="arrow down"
      width={20}
      height={20}
    />
  </a>
</button>
  )
}

export default Explorebtn