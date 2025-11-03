import React from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p.id === id);

  if (!paste) {
    return <div className='text-red-500 text-center mt-10'>Paste not found</div>;
  }

  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between'>
        <input
          className='p-1 rounded-2xl text-gray-950 font-bold ml-8 mt-4 w-[99%] border-gray-950 border-2 h-[50px] bg-amber-500'
          type='text'
          value={paste.title}
          disabled
        />
      </div>

      <div>
        <textarea
          className='text-blue-500 mt-4 ml-10 min-w-[500px] p-3 border-gray-950 border-2 rounded-lg'
          value={paste.content}
          disabled
          rows={20}
        ></textarea>
      </div>
    </div>
  );
};

export default ViewPaste;
