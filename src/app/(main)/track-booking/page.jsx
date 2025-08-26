'use client'

import { usePathname } from 'next/navigation'
import React from 'react'

function TrackBooking() {
  const pathname = usePathname()
  console.log(pathname, "pathname")
  
  return (
    <div>
       track booking
    </div>
  )
}

export default TrackBooking
