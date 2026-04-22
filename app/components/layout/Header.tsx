import Image from "next/image"
import Link from "next/link"
import { IoIosArrowDown } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import { FaBars } from "react-icons/fa";

const Header = () => {
  return (
    <div className="bg-secondary ">
      <div className=" flex px-4 max-w-360 mx-auto items-center py-3 justify-between text-white/60">
      <p>Available 24/7 at (405) 555-0128</p>
      <div className="hidden lg:flex items-center gap-6">
<Link href={"/"}>Delivery & returns</Link>
<Link href={"/"}>Track order</Link>
<Link href={"/"}>Blog</Link>
<Link href={"/"}>Contacts</Link>
      </div>
      <div className="hidden lg:flex gap-3 items-center">
        <Image
      src={"/flag-usa.png"}
      width={30}
      height={30}
      alt=""
      unoptimized
      />
      <p>Eng / $</p>
      <IoIosArrowDown/>
      </div>

      <div className="hidden lg:flex items-center">
        <FaRegUser/>
        <p>
          Log in / Register
        </p>
      </div>
      <FaBars className="flex lg:hidden"/>
    </div>
    </div>
  )
}

export default Header