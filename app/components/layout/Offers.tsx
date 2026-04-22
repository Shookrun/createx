import Link from 'next/link';
import React from 'react'
import { MdOutlineArrowBackIosNew } from "react-icons/md";
import { MdArrowForwardIos } from "react-icons/md";

const Offers = () => {
  return (
    <div className='bg-main flex items-center p-2 justify-center gap-3 text-white'>
<MdOutlineArrowBackIosNew/>
<p>Up to 70% Off. </p>
<Link href={"/"} className='underline'>Shop our latest sale styles</Link>
<MdArrowForwardIos/>
    </div>
  )
}

export default Offers