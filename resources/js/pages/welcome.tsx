import useBanners from '@/hooks/banners/use-banners'
import React from 'react'

export default function welcome() {
    const{banners}=useBanners()
  return (
    <div>welcome</div>
  )
}
