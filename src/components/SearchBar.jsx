import React from 'react'


const SearchBar = () => {
  return (
    <div>
      <input type="text" name="codeTittle" id="codeTittle" onChange={(e)=>{
        setText(e.target.value)
      }}/>
    </div>
  )
}

export default SearchBar
