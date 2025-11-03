import React,{useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../../features/pasteSlice'
import toast from 'react-hot-toast'

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes)
  const[searchTerm, setSearchTerm] = useState('')
  const dispatch = useDispatch()
  const filteredData = pastes.filter((paste)=>paste.title.toLowerCase().includes(searchTerm.toLowerCase()))
  function handleDelete(id){
dispatch(removeFromPastes(id))
    
  }
  function handleCopy(content){
    navigator.clipboard.writeText(content)
    toast.success('Copied to clipboard')
  }
  function handleShare(paste) {
  if (navigator.share) {
    navigator.share({
      title: paste.title,
      text: paste.content,
      url: window.location.href
    }).catch(() => {
      alert('Sharing cancelled or failed');
    });
  } else {
    navigator.clipboard.writeText(paste.content);
    alert('Content copied to clipboard (share not supported)');
  }
}

  return (
    <div>
      <input className='p-2 border-gray-950 border-2 rounded-2xl min-w-[600px] text-gray-950 font-bold bg-amber-400 mt-4' 
      type="text"
      placeholder='Search here' 
      value={searchTerm}
      onChange={(e)=>setSearchTerm(e.target.value)}/>
      <div className='flex flex-col gap-5  mt-8'>{
        filteredData.length > 0 && filteredData.map((paste)=>{
          return(
            <div   key={paste._id || paste.title} 
            className='text-cyan-500 font-bold  text-center border-2 border-gray-950 rounded-2xl p-4 min-h-[500px] '>
            <div>
              {paste.title}
            </div>
            <div>
              {paste.content}
            </div> 
            <div className='flex flex-row gap-4 place-content-evenly mt-70 '>
              <button>
                <a href={`/?pasteId=${paste?._id}`}>Edit</a></button>
              <button>
                <a href={`/pastes/${paste?._id}`}>View</a>
            </button>
              <button onClick={()=> handleDelete(paste?._id)}
                >Delete</button>
              <button onClick={()=>handleCopy(paste?.content)}>Copy</button>
              <button onClick={()=>handleShare(paste)}>Share</button>
              
            </div>
            <div className='mt-10'>
              {paste.createdAt}
            </div>
            </div>
          )

        })
        }
            
    </div>
    </div>
  )
}

export default Paste  