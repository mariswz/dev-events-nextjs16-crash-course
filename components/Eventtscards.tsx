import Link  from 'next/link';
import React from 'react'
import Image from 'next/image'

interface props {
   
    title: string;
    image: string;
    slug: string;
    location:string;
    date: string;
    time: string;

}

function Eventtscards({title, image, slug, location, date, time}: props ) {
    return (
      <Link href={`/events/${slug}`} id="event-card">
            <Image src={image} alt={title} width={410} height={300} className="poster" />
            <h3>{title}</h3>

          <div className="flex flex-row gap-2">
               <Image
                src="/icons/pin.svg"
                alt="location icon" width={16} height={16}>
                </Image>
            <p>{location}</p>
            </div>
            <div className="flex flex-row gap-4">
            <div className="flex flex-row gap-2">
                <Image
                src="/icons/calendar.svg"
                alt="calendar icon" width={16} height={16}></Image>
                <p>{date}</p>
            </div>
            <div className="flex flex-row gap-2">
                <Image
                src="/icons/clock.svg"
                alt="clock icon" width={16} height={16}></Image>
                <p>{time}</p>
            </div>
            </div>
        </Link>
  )
}

export default Eventtscards