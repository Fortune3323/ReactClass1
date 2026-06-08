// // import React from 'react'
// // import Sidebar from '../Hooks/Slidebar'

// // function SIdebar() {
// //   return (
// //     <div className='flex '>
// //       {/* <Slidebar /> */}
// //       <div className='flex-1 min-h-screen bg-purple-700 flex items-center justify-center '>
// //         <h1 className='text-3xl font-bold '>HELLO MAYHEM </h1>
// //       </div>
// //     </div>
// //   )
// // }

// // export default SIdebar

// import React, { useState } from 'react'
// import { FaCodepen } from "react-icons/fa";
// import { FaLessThan } from "react-icons/fa6";



// function Sidebar() {

//     let [myColor, setMyColor] = useState(false);



//     let toggleColor = () => {
//     setMyColor(!myColor);
//     // alert('hiii')
//   };


//     return (
//     <div>
//         <section className='h-screen w-full pt-4  bg-purple-600 pl-5'>
//             <div className={`"h-[96vh] w-[5%]  rounded-3xl bg-gray-900 duration-300  "  
                    
//                      ${ myColor === true ? "translate-x-[0%] " : " w-[20%]" }`}  >
//                         <div className="flex pr-5 h-[96vh] w-[ rounded-2xl  text-white pl-5 justify-between">
//                             <section 
//                              className={` 'font-bold flex text-2xl bg--200 h-[40px] ' 
//                               ${
//                              myColor === true ? "hidden " : " block"
//                                }`}>
//                                       C< FaCodepen className='mt-1 ' />DPEN                              
//                                 </section>
               
//                     <section 
//                      onClick={toggleColor}
//                       className='mt-3 cursor-pointer w-[20px]  h-[20px] ml-[30px] '>
//                       <FaLessThan />
//                      </section>
                                      
//                         </div> 
                          
//                     </div>
                    
//         </section>
       
        
//     </div>
//   )
// }

// export default Sidebar           