import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./style.css"

// import Usestate from './Usestate'
// import './style'
// import Wrap from './Wrap'
// import Box from './Box'
// import UseState  from './UseState/UseState'
// import SalesApp from './SalesApp/Salesapp'
// import UseState from './Hooks/UseState'
// import Sidebar from './Hooks/Sidebar'
// import Slidebar from './Component/Slidebar'
import UseContext from './Hooks/UseContext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  {/* <Wrap/> */}
  {/* <Box/> */}
  {/* <UseState/> */}
  {/* <SalesApp/> */}
  {/* <Sidebar/> */}
  {/* <Slidebar/> */}
  <UseContext/>
  </StrictMode>,
)
