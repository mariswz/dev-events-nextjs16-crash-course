'use client'
import React from 'react'
import Image from 'next/image'
import posthog from 'posthog-js'
import "../app/globals.css"


function Explorebtn() {
  const handleExploreClick = () => {
    console.log('Explore button clicked')
    posthog.capture('explore_events_clicked')
  }

  return (
   <button
  type="button"
  id="explore-btn"
  className="mt-7 mx-auto"
  onClick={handleExploreClick}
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
