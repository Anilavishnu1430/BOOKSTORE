import React, { createContext, useState } from 'react'

//create context
export const searchContext = createContext("")

function SearchContextShare({children}) {
  //Global state creation
  const [searchKey,setSearchKey]=useState("")
  return (
    <searchContext.Provider value={{searchKey,setSearchKey}}>
      {children}
    </searchContext.Provider>
  )
}

export default SearchContextShare
