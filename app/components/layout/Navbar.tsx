import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { IoSearchOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaBars } from 'react-icons/fa';

const Navbar = () => {
  return (
    <div className='flex justify-between w-full p-6 max-w-360 mx-auto gap-10 items-center'>
      <Image
      src={"/logo.png"}
      width={120}
      height={120}
      alt=''
      />
<div className='hidden lg:flex items-center gap-10'>
  <Link href={"/"}>Women</Link>
<Link href={"/"}>Men</Link>
<Link href={"/"}>Girls</Link>
<Link href={"/"}>Boys</Link>
<Link className='text-red-500 font-bold' href={"/"}>Sale</Link>
</div>

<div className='hidden lg:flex  items-center border justify-between px-4 w-[20%]'>
  <input type="text" className='inline-block outline-0 px-4 py-2 w-[80%]' placeholder='Search for products..' />
  <IoSearchOutline/>
</div>

<div className='hidden lg:flex items-center gap-2'>
  <div className='flex border-r pr-2  border-black/30 items-center gap-3'>
  <CiHeart className='text-2xl'/>
  <p>2</p>
</div>

<div className='flex items-center gap-2'>
<MdOutlineShoppingCart className='text-2xl'/>
<p className='bg-[#03CEA4] text-center px-2 rounded-lg'>4</p>
</div>
</div>
<FaBars className='text-main cursor-pointer'/>
    </div>
  )
}

export default Navbar