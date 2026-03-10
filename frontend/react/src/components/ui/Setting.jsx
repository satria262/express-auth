import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom';

export const Setting = () => {
    const { logout } = useAuth()
    const [menu, setMenu] = useState(false);

    const navigate = useNavigate()

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    return (
        <>
        <div className="">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6" role='button' onClick={() => setMenu(!menu)}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
            </svg>
        </div>
        <>
        {menu && (
            <div className='absolute right-4 mt-16 bg-gray-200 px-2 py-1 rounded-lg'>
                <button className='text-red-400 font-semibold bg-red-200 px-2 rounded-lg' onClick={handleLogout}>Logout</button>
            </div>
        )}
        </>
        </>
    )
}