import { useEffect, useState } from "react"
import {api} from "../../../services/api"

export default function Create ({show, setShow, render}) {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [price, setPrice] = useState('')
    const [error, setError] = useState('')

    const save = async () => {
        const input = {
            name,
            description,
            price
            }
        if (!name || !description || !price) {
            setError('Semua field wajib di isi!')
        }
        const response = await api.post('/products/create', input)
        render()
    }
    return (
        <div className="fixed inset-0 flex flex-col h-full overflow-hidden ">
            <div className="bg-black/40 flex-1 flex justify-center items-start -mb-2" role="button" onClick={() => setShow(false)}>
                {error && <p className="bg-red-200 text-red-500 px-2 py-1 rounded-lg mt-4 animate-pulse">{error}</p>}
            </div>
            <div className="bg-white w-full h-6/10 py-2 z-10 px-4 rounded-t-2xl absolute bottom-0">
                <div className="bg-black/40 w-10 h-1.5 rounded-lg mx-auto"></div>
                <div className="flex flex-col space-y-2 border-b pb-4 border-b-gray-200 mt-4">
                    <div className="flex">
                        <label htmlFor="" className="font-medium text-xl">Product Name</label>
                    </div>
                    <input type="text" placeholder="Product name..." className="rounded-lg p-2 border-gray-200 border outline-none" onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="flex flex-col space-y-2 border-b pb-4 border-b-gray-200">
                    <div className="flex">
                        <label htmlFor="" className="font-medium text-xl">Description</label>
                    </div>
                    <input type="text" placeholder="Product Description..." className="rounded-lg p-2 border-gray-200 border outline-none" onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className="flex flex-col space-y-2 border-b pb-4 border-b-gray-200">
                    <div className="flex">
                        <label htmlFor="" className="font-medium text-xl">Price</label>
                    </div>
                    <input type="number" className="rounded-lg p-2 border-gray-200 border outline-none" onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div className="flex space-x-4">
                    <button className="bg-[#5a3d8b2b] text-[#5A3D8B] w-full rounded-lg text-2xl py-4 font-semibold" onClick={() => setShow(false)}>Close</button>
                    <button className="bg-[#5A3D8B] text-white w-full rounded-lg text-2xl py-4 font-semibold" onClick={save}>Save</button>
                </div>
            </div>
        </div>
    )
}