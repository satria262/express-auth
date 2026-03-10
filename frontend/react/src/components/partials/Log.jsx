import { useState } from "react"
import { motion, AnimatePresence } from 'framer-motion'
import {api} from "../../services/api";

export default function Log({product, editModal, activeLog, setActiveLog, render}) {

    const dropdownVariants = {
    hidden: {
        opacity: 0,
        scale: 0.95,
        y: -5
    },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        y: -5
    }
    };

    const dropdown = () => {
        if (activeLog === product._id) {
            setActiveLog(null)
        } else {
            setActiveLog(product._id)
        }
    }

    const edit = () => {
        editModal(product._id)
        setActiveLog(null)
    }

const destroy = async () => {
        const response = await api.post(`/products/${product._id}/delete`)
        render()
    }
    return (
        <div className="my-4 border-b pb-2 border-b-gray-300 flex items-center w-full space-x-2">
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-14 text-[#5A3D8B] rounded-lg p-2.5 bg-[#5a3d8b1f]">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M9 16.5v.75m3-3v3M15 12v5.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
            </div>
            <div className="w-full ">
                <div className="flex justify-between items-center">
                    <p className="font-medium">{ product.name}</p>
                    <div className="">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4" role="button" onClick={() => dropdown()}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </div>
                </div>
                <div className="relative flex justify-between items-center">
                    <p className="font-semibold text-2xl">Rp. {product.price}</p>
                    <p className="font-light">{new Date(product.updatedAt).toLocaleString("id-ID", {
                        minute: "2-digit",
                        hour: "2-digit",
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    })}</p>
                    <AnimatePresence>
                        {activeLog === product._id  &&
                        <motion.div
                            className="absolute right-0 top-4 -mt-4 bg-gray-200 rounded-lg p-1 space-y-1"
                            variants={dropdownVariants}
                            initial="hidden"
                            animate="visible"
                            exit="esxit"
                            transition={{ duration: 0.2 }}>
                            <>
                                <p className="text-green-500 font-semibold bg-green-100 px-2 py-0.5 rounded-lg" role={"button"} onClick={() => edit()}>Edit</p>
                                <p className="text-red-500 font-semibold bg-red-100 px-2 py-0.5 rounded-lg" role={"button"} onClick={() => destroy()}>Delete</p>
                            </>
                        </motion.div>
                        }
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}