import React,{useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../../features/pasteSlice';

const Home = () => {
    const [title, setTitle] = useState("");
    const [value,setValue]= useState("");
    const [searchParams,setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch()
    const allPastes = useSelector((state)=>state.paste.pastes);
    useEffect(()=>{
            if(pasteId){
              const paste = allPastes.find((p)=>p._id === pasteId)
              setTitle(paste.title);
              setValue(paste.content);
            }
          },[pasteId])


    function createPaste(){
      
        const paste = {
          title : title,
          content : value,
          _id:pasteId || Date.now().toString(36),
          createdAt: new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'})
        }
          

        if(pasteId){
            dispatch(updateToPastes(paste))
        }
        else{
             dispatch(addToPastes(paste))
        }

        setTitle("");
        setValue("");
        setSearchParams({});
    }
  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between '>
      <input 
      className='p-1  rounded-2xl text-gray-950 font-bold ml-8 mt-4 w-[66%] border-gray-950 border-2 h-[50px] bg-amber-500'
      type="text" 
      placeholder='Enter title here'
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      />

      <button onClick={createPaste}
       className='  mt-4 h-[50px] w-45 '  >{
       pasteId ? "Update My Paste" : "Create My Paste"
       }
      </button>
    </div>
    <div>
      <textarea
        className = 'text-blue-500 mt-4 ml-10 min-w-[500px] p-3  border-gray-950 border-2 rounded-lg'
        value={value}
        placeholder='Enter content here'
        onChange={(e)=>setValue(e.target.value)}
        rows={20} >
      </textarea>
    </div>
    </div>

  )

}
export default Home
