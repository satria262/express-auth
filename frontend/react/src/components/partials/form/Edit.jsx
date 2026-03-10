import { useState, useEffect, render } from "react"
import {api} from "../../../services/api"

export default function Edit ({ setEdit, selectedProduct, setSelectedProduct, render}) {

    // useEffect(() => {
    //     function test() {
    //         console.log(selectedProduct)
    //     }
    //     test()
    // }, [])
    const update = async (e) => {
        e.preventDefault()
        const data = selectedProduct
        const response = await api.post(`/products/${selectedProduct._id}/edit`, data)
        render()
        setEdit(null)
    }


    return (
            <div className="fixed inset-0 flex h-full flex-col">
                <div className="bg-black/40 flex-1 -mb-2" role="button" onClick={() => setEdit(false)}></div>
                <div className="bg-white w-full h-6/10 rounded-t-2xl py-2 z-10 px-4 absolute bottom-0">
                    <div className="bg-black/40 w-10 h-1.5 rounded-lg mx-auto" onClick={() => setEdit(false)}></div>
                    <div className="flex flex-col space-y-2 border-b pb-4 border-b-gray-200 mt-4">
                        <div className="flex">
                            <label htmlFor="" className="font-medium text-xl">Product Name</label>
                        </div>
                        <input type="text" placeholder="Product name..." className="rounded-lg p-2 border-gray-200 border outline-none" onChange={(e) =>
                            setSelectedProduct({
                                ...selectedProduct,
                                name: e.target.value
                            })
                            } 
                            value={selectedProduct.name} />
                    </div>
                    <div className="flex flex-col space-y-2 border-b pb-4 border-b-gray-200">
                        <div className="flex">
                            <label htmlFor="" className="font-medium text-xl">Description</label>
                        </div>
                        <input type="text" placeholder="Product Description..." className="rounded-lg p-2 border-gray-200 border outline-none" onChange={(e) =>
                            setSelectedProduct({
                                ...selectedProduct,
                                description: e.target.value
                            })
                        } value={selectedProduct.description} />
                    </div>
                    <div className="flex flex-col space-y-2 border-b pb-4 border-b-gray-200">
                        <div className="flex">
                            <label htmlFor="" className="font-medium text-xl">Price</label>
                        </div>
                        <input type="number" className="rounded-lg p-2 border-gray-200 border outline-none" onChange={(e) =>
                            setSelectedProduct({
                                ...selectedProduct,
                                price: e.target.value
                            })
                        } value={selectedProduct.price} />
                    </div>
                    <div className="flex space-x-4">
                        <button className="bg-[#5a3d8b2b] text-[#5A3D8B] w-full rounded-lg text-2xl py-4 font-semibold" onClick={() => setEdit(false)}>Close</button>
                        <button className="bg-[#5A3D8B] text-white w-full rounded-lg text-2xl py-4 font-semibold" onClick={update}>Save</button>
                    </div>
                </div>
            </div>
        )
}