import Explorebtn from '@/components/Explorebtn'
import React from 'react' 
import "./globals.css";
import Eventtscards from '@/components/Eventtscards';
import { events } from '@/lib/constants';

export default function page() {
  return (
    <section>
      <h1 className='text-center'>
       the ultimate hub for every dev event <br/>you mustnot miss!
      </h1>
      <p className='text-center mt-5'>
      Hackathons, conferences, workshops, meetups - we ve got them all covered. 
      </p>
      <Explorebtn />
      <div className=''>
        <h3>
          Featured Event 
        </h3>
        <ul className='events'>
          {events.map((item) => (
            <li key={item.title} className="list-none">
              <Eventtscards {...item} />
            </li>
          ))}
        </ul>

      </div>
      
    </section>
 )
}
