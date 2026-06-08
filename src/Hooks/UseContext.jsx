import React, { createContext, useState } from 'react'

export let SamContext = createContext()

function ContextHolder({ children }) {
  let [theme, setTheme] = useState(false)

  let toggleTheme = () => {
    setTheme(!theme)
  }

  return (
    <SamContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </SamContext.Provider>
  )
}

export default ContextHolder