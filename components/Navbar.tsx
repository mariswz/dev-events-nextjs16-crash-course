'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import posthog from 'posthog-js'


function Navbar() {
  const handleNavClick = (label: string, href: string) => {
    posthog.capture('nav_link_clicked', {
      label,
      href,
    })
  }

  return (
      <header>
          <nav>
              <Link href='/' className="logo" onClick={() => handleNavClick('logo', '/')}>
<Image
  src="/icons/logo.png"
  alt="logo"
  width={40}
  height={40}
  priority
/>                  <p>DevEvent</p>
                  </Link>

              <ul>
                  <Link href="/" className="nav-link" onClick={() => handleNavClick('Home', '/')}>
                            Home
                        </Link>

                        <Link href="/events" className="nav-link" onClick={() => handleNavClick('Events', '/events')}>
                            Events
                        </Link>
                        <Link href="/create-events" className="nav-link" onClick={() => handleNavClick('Create Event', '/create-events')}>
                            Create Event
                        </Link>
                  </ul>

          </nav>

    </header>
  )
}

export default Navbar
