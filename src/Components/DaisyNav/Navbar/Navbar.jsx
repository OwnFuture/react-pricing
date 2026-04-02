import { Menu } from 'lucide-react';
import { useState } from 'react';
import { X } from 'lucide-react';

const navData = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];

const Navbar = () => {

    const links=navData.map(route=><li className='mr-5'><a href={route.path}>{route.name}</a></li>)
    const [open,setOpen]=useState(false);
    return (
       <nav className="flex justify-around items-center pt-3">

        <span onClick={()=>setOpen(!open)} className='flex items-center gap-5 cursor-pointer'>

            {
                open?<X className='md:hidden'></X>: <Menu className='md:hidden'></Menu>
            }

           <ul className='md:hidden'>
                {links}
            </ul>  

        <h3 className="text-3xl">My Navbar</h3>
        </span>
           <ul className='md:flex hidden'>
            {
                links
            }
           </ul>

           <button className="btn btn-secondary">Sign In</button>
       </nav>
    );
};

export default Navbar;