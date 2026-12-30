import React from 'react'
interface Props{
    title:string;
    subtitle?:string;
    children?:React.ReactNode
}
export default function PageHeader({title,subtitle,children}:Props) {
  return (
    <div className='flex items-center justify-between'>
        <div className='flex flex-col'>
            <h1>{title}</h1>
            <p>{subtitle}</p>

        </div>
        <div>
            {children}
        </div>

    </div>
  )
}
