// import React, { useRef, useState } from "react";

// function SalesApp() {
//   let [price, setPrice] = useState("");
//   let [cost, setCost] = useState("");
//   let qty = useRef();

//   let togglePrice = () => {
//     if (price === "") {
//       setPrice(2000);
//     } else {
//       setPrice("");
//     }
//   };

//   let forCost = () => {
//     setCost(price * qty.current.value);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-start justify-center pt-16">
//       <div className="w-full max-w-3xl bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        
//         <div className="px-6 py-4 border-b border-gray-100">
//           <h2 className="text-lg font-semibold text-gray-700 tracking-wide">
//             Sales
//           </h2>
//         </div>

//         <table className="w-full">
//           <thead>
//             <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
//               <th className="px-6 py-3 text-left font-medium">Item</th>
//               <th className="px-6 py-3 text-left font-medium">Quantity</th>
//               <th className="px-6 py-3 text-left font-medium">Price</th>
//               <th className="px-6 py-3 text-left font-medium">Cost</th>
//             </tr>
//           </thead>

//           <tbody>
//             <tr className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
//               <td className="px-6 py-3 flex items-center gap-2 text-gray-700">
//                 <input onClick={togglePrice} type="checkbox" className="accent-indigo-500" />
//                 Shoe
//               </td>

//               <td className="px-6 py-3">
//                 <input
//                   onInput={forCost}
//                   ref={qty}
//                   type="number"
//                   min="0"
//                   className="w-20 border border-gray-200 rounded-md px-2 py-1 text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-300"
//                 />
//               </td>

//               <td className="px-6 py-3">
//                 <input
//                   type="number"
//                   value={price}
//                   disabled
//                   className="w-20 border border-gray-200 rounded-md px-2 py-1 text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-300"
//                 />
//               </td>

//               <td className="px-6 py-3">
//                 <input
//                   type="number"
//                   value={cost}
//                   disabled
//                   className="w-20 border border-gray-200 rounded-md px-2 py-1 text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-indigo-300"
//                 />
//               </td>
//             </tr>
//           </tbody>

//           <tfoot>
//             <tr className="border-t border-gray-100 bg-gray-50">
//               <td colSpan="4" className="px-6 py-3 flex justify-end gap-3">
//                 <button className="text-sm font-medium text-indigo-500 uppercase tracking-wider hover:text-indigo-700 transition-colors">
//                   Total
//                 </button>
//                 <span className="text-xl font-bold text-gray-700">
//                   500
//                 </span>
//               </td>
//             </tr>
//           </tfoot>
//         </table>

//       </div>
//     </div>
//   );
// }

// export default SalesApp;