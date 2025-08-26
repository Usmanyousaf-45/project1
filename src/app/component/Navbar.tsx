import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex bg-red-800 text white p-4 justify-between'>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
    </div>
  )
}

export default Navbar