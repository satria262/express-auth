import Searchbar from "../../components/ui/Searchbar";
import Clock from "../../components/ui/Clock";
import Log from '../../components/partials/Log'
import { useState, useEffect } from "react";
import Create from "../../components/partials/form/Create";
import Edit from "../../components/partials/form/Edit";
import {api, currentUser } from "../../services/api";
import { Setting } from "../../components/ui/Setting";

export default function Dashboard({}) {
    const [user, setUser] = useState(currentUser);
    const [products, setProducts] = useState([])
    const [show, setShow] = useState(false)
    const [edit, setEdit] = useState(false)
    const [query, setQuery] = useState('')
    const [productId, setProductId] = useState('')
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [activeLog, setActiveLog] = useState(null)

    const search = (search) => {
        setQuery(search)
    }

    const editModal = (id) => {
        const selected = products.find((product) => product._id == id)
        setSelectedProduct(selected)
        setEdit(true)
    }
    const filteredProducts = products.filter((product) =>
            product.name.toLowerCase().includes(query.toLowerCase()))

    const render = async () => {
        const res = await api.get('/products')
        setProducts(res.data.data.reverse())
    }
    useEffect(() => {
        render()
    }, [])
    return (
        <div className={`mx-4 my-2`}>
            <div className="space-y-2 mt-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-[#5A3D8B] font-semibold text-4xl">Hello {user.name}</h1>
                    <Setting />
                </div>
                <Clock />
            </div>
            <Searchbar search={search} />
            <div className="flex justify-between">
                <p className="text-[#5A3D8B] font-semibold text-xl my-4">All Products</p>
                <button className="text-[#5A3D8B] font-semibold text-xl my-4" onClick={() => setShow(!show)}>Add</button>
            </div>
            {filteredProducts.map((product, i) => (
            <Log product={product} key={i} activeLog={activeLog} render={render} setActiveLog={setActiveLog} query={query} editModal={editModal} />
            ))}
            {
                show &&
                <>
                <Create setShow={setShow} render={render} />
                </>
            }
            {
                edit &&
                <Edit setEdit={setEdit} selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct} render={render} />
            }
        </div>
    )
}