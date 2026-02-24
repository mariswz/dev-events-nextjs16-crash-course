import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


function Navbar() {
  return (
      <header>
          <nav>
              <Link href='/' className="logo">
<Image
  src="/icons/logo.png"
  alt="logo"
  width={40}
  height={40}
  priority
/>                  <p>DevEvent</p>
                  </Link>

              <ul>
                  <Link href="/" className="nav-link">
                            Home
                        </Link>
                        
                        <Link href="/events" className="nav-link">
                            Events
                        </Link>
                        <Link href="/create-events" className="nav-link">
                            Create Event
                        </Link>
                  </ul>
              
          </nav>
          
    </header>
  )
}

export default Navbar