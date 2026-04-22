import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Categories = () => {
  return (
    <div className='flex items-center relative -top-40  gap-6 justify-center'>
       <Link href={"/categories/women"}>
        <div className='flex items-center justify-center flex-col gap-2 font-bold'>
            <Image
            src={'/women.png'}
            width={300}
            height={300}
            alt=''
            />
            <p>
                Women’s
            </p>
        </div>
       </Link>
        <Link href={"/categories/men"}>
        <div className='flex items-center justify-center flex-col gap-2 font-bold'>
            <Image
            src={'/men.png'}
            width={300}
            height={300}
            alt=''
            />
            <p>Men’s</p>
        </div>
        </Link>
       <Link href={"/categories/kids"}>
        <div className='flex items-center justify-center flex-col gap-2 font-bold'>
            <Image
            src={'/kid.png'}
            width={300}
            height={300}
            alt=''
            />
            <p>Kids’</p>
        </div>
       </Link>
    </div>
  )
}

export default Categories