// import React from 'react'
// import { motion } from "framer-motion";
// import { FaLessThan, FaCodepen } from 'react-icons/fa';
// import { menuItems } from '../data';
// import Navitem from './Navitem';


// const Slidebar = () => {
//   const [isOpen, setIsOpen] = React.useState(false);
//   return (
//     <div className='bg-purple-900 text-white h-screen '>
//     {/* <div className='bg-gray-900 text-white h-[96vh] w-[20%] rounded-3xl pl-5 pt-4 ml-[20px]' > */}
    
//         <motion.div
//         initial={{width:60 }}
//         animate={{width: isOpen ? 240 : 60}}
//         transition={{ duration: 0.4 }}
//         className='bg-gray-900 text-white h-[96vh] w-[300px]] rounded-3xl pl-5 pt-4 ml-[20px] absolute top-4' 
        
//         > 
//         <div classname='text-xl font-bold mb-4 flex justify-center items-center h-[20px] flex-2'> CODEPEN
//             <button 
//             className=' mb-4 ml-[30px] '
//             onClick={() => setIsOpen(prev =>
//                !prev)} >
//                 <FaLessThan className='hover:cursor-pointer'/> 
//             </button>
//             </div>
//             <nav className='flex flex-col gap-3'>
//                 {menuItems.map((item, index) => (
              
//                   <Navitem 
//                   key={index} 
//                   icon={item.icon} 
//                   text={item.text} 
//                   isOpen={isOpen}
//                   setIsOpen={setIsOpen}/> 
//                 ))}
//             </nav>
//         </motion.div>
//     </div>
//     // </div>
//   )
// }

// export default Slidebar
