'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const ref = useRef(null);
  const isInView = useInView(ref, { once:true });


  useEffect(() => {

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll',handleScroll);

    return ()=> window.removeEventListener('scroll',handleScroll);

  },[]);


  // stop page scroll when menu open
  useEffect(()=>{

    if(isOpen){
      document.body.style.overflow="hidden";
    }
    else{
      document.body.style.overflow="auto";
    }

    return()=>{
      document.body.style.overflow="auto";
    }

  },[isOpen]);



return (

<motion.header

ref={ref}

initial={{opacity:0,y:-20}}

animate={
isInView
? {opacity:1,y:0}
: {}
}

transition={{
duration:.5
}}

className={`
fixed
top-0
left-0
w-full
z-[100]
bg-white/95
backdrop-blur-md
transition-all
duration-300

${isScrolled 
? "shadow-lg"
:"shadow-sm"
}

`}

>


<div className="
max-w-7xl
mx-auto
px-4
sm:px-6
lg:px-8
">


<div className="
flex
items-center
justify-between
h-16
md:h-20
">


{/* Logo */}

<Link

href="/"

className="
flex
items-center
gap-2
text-xl
sm:text-2xl
font-bold
text-primary
"

>

<span className="text-3xl">
🎓
</span>

<span>
Leaders Inn
</span>

</Link>



{/* Desktop Menu */}

<nav className="
hidden
md:flex
items-center
gap-8
">


{
siteConfig.navLinks.map((link)=>(

<Link

key={link.name}

href={link.path}

className="
text-sm
font-medium
text-text
hover:text-primary
transition
relative

after:absolute
after:left-0
after:-bottom-1
after:h-0.5
after:w-0
after:bg-primary
hover:after:w-full
after:transition-all

"

>

{link.name}

</Link>

))
}


</nav>





{/* Mobile Button */}

<button

onClick={()=>setIsOpen(true)}
style={{ marginRight: '50px' }}
className="
md:hidden
p-2 mr-[-12px]
rounded-lg
hover:bg-gray-100
transition
"

>

<Menu size={26}/>

</button>



</div>

</div>





{/* MOBILE MENU */}

<AnimatePresence>


{

isOpen &&

<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

exit={{opacity:0}}

className="
fixed
inset-0
z-[9999]
bg-black/50
backdrop-blur-sm
md:hidden
"

onClick={()=>setIsOpen(false)}

>


<motion.div


initial={{
x:"100%"
}}

animate={{
x:0
}}

exit={{
x:"100%"
}}

transition={{
type:"spring",
stiffness:250,
damping:25
}}


className="
fixed
right-0
top-0
h-screen
w-[85%]
max-w-sm
bg-white
shadow-2xl
z-[10000]
flex
flex-col
"


onClick={(e)=>e.stopPropagation()}


>


{/* Drawer Header */}

<div className="
flex
justify-between
items-center
p-4
border-b
">


<h2 className="
text-xl
font-bold
text-primary
">

Menu

</h2>


<button

onClick={()=>setIsOpen(false)}

className="
p-2
rounded-lg
hover:bg-gray-100
"

>

<X size={25}/>

</button>


</div>





{/* Links */}

<div className="
flex-1
overflow-y-auto
p-4
">


<nav className="space-y-2">


{
siteConfig.navLinks.map((link)=>(


<Link

key={link.name}

href={link.path}

onClick={()=>setIsOpen(false)}

className="
block
px-4
py-3
rounded-xl
text-base
font-medium
hover:bg-primary/5
hover:text-primary
transition
"

>

{link.name}

</Link>


))

}


</nav>





<div className="
mt-6
pt-6
border-t
space-y-3
">


<Link

href="/admission"

className="
block
w-full
text-center
bg-primary
text-white
py-3
rounded-xl
font-semibold
"

>

Apply Now

</Link>



<Link

href="/contact"

className="
block
w-full
text-center
border-2
border-primary
text-primary
py-3
rounded-xl
font-semibold
"

>

Contact Us

</Link>


</div>






<div className="
mt-8
pt-6
border-t
space-y-4
text-sm
">


<div className="flex gap-3">

<MapPin 
size={20}
className="text-primary"
/>

<span>
{siteConfig.address}
</span>

</div>




<a
href={`tel:${siteConfig.phone}`}
className="flex gap-3"
>

<Phone
size={20}
className="text-primary"
/>

{siteConfig.phone}

</a>




<a
href={`mailto:${siteConfig.email}`}
className="flex gap-3"
>

<Mail
size={20}
className="text-primary"
/>

{siteConfig.email}

</a>



</div>




</div>


</motion.div>


</motion.div>

}


</AnimatePresence>



</motion.header>

);

};
