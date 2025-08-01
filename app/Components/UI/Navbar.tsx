import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header className='Navbar-container'>
      <nav className='Navbar'>
        <Link className='Navbar-Link' href="">HOME</Link>
        <Link className='Navbar-Link' href="">Blog</Link>
        <Link className='Navbar-Link' href="">Portofolio</Link>
        <Link className='Navbar-Link' href="">About</Link>
        <Link className='Navbar-Link' href="">Contact</Link>
      </nav>

    </header>
  )
}

export default Navbar
