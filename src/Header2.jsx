import React from 'react'

const Header2 = () => {
  return (
    <div>
        <nav className='h-[10vh] w-[100vw] bg-[#1E3932] flex '>
            <div className='h-[10vh] w-[80vw] bg-[#1E3932] ml-32 flex items-center justify-between'>
            <ul className='flex justify-between items-center w-[80vw]'>
            <li className='text-amber-50 text-xl'>Starbucks</li>
            <li className=' text-amber-50 border-1 rounded-[20px] p-[5px] w-24 text-xs font-bold pl-3 h-[30px]'>Know More</li>
            </ul>
            </div>
        </nav>
    </div>
  )
}

export default Header2
