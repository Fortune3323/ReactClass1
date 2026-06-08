// import React, { useState } from "react";

// // React hooks
// // useState: is used to store values that you know you'll change later.
// // It comes with a function that is used to update that value.
// // useRef
// // useEffect
// // useNav
// // useLocation
// // useContext

// function ReactHooks() {
//   let [num, setNum] = useState(0);
//   // let [myColor, setMyColor] = useState("lime");
//   let [myColor, setMyColor] = useState(true);

//   function increaseNum() {
//     setNum(num = num + 1);
//   }

//   // let bgchanger = () => {
//   //   if (myColor === "lime") {
//   //     setMyColor("blue");
//   //   } else {
//   //     setMyColor("lime");
//   //   }
//   // }

//   let toggleColor = () => {
//     setMyColor(!myColor);
//   };

//   // ? :
//   // if - else

//   return (
//     <div>
//       {/* <h1 className="text-3xl font-extrabold">{num}  lorem30</h1>

//       <button
//         onClick={increaseNum}
//         className="bg-black p-2 rounded-md hover:bg-blue-400 text-white cursor-pointer"
//       >
//         click me
//       </button> */}

//       {/* <section className={`h-25 w-25 style={{backgroundColor: myColor}}`}></section> */}

//       <section
//         className={`h-25 w-40 bg-black duration-300 text-white ${
//           myColor === true ? "translate-x-[-100px]" : "translate-x-0" }`} >Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet reprehenderit eos eam?</section>

//       <button
//         onClick={toggleColor}
//         className="bg-red-800 p-2 rounded-md text-white cursor-pointer"
//       >
//         change bg
//       </button>
//     </div>
//   );
// }

// export default ReactHooks;