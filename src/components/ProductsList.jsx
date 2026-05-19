import React from 'react'
import { useEffect,useState } from 'react'
import {useNavigate} from 'react-router'
function ProductsList() {
    let [products, setProducts] = useState([])
    let [loading, setLoading] = useState(false)
    let [error, setError] = useState(null)
    let [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();
    //navigate to product component
    const gotoProduct = (productObj) => {
        //navigation logic
        //while navigating transfer product obj too
        navigate(`/products/${productObj.id}`, { state: { products: productObj } });
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const searchProduct = (e) => {
        e.preventDefault(); // Prevent form reload
        if (!searchTerm.trim()) return;
        // Find product by title (case-insensitive, partial match)
        const foundProduct = products.find(
            (product) => product.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
        );
        if (foundProduct) {
            navigate(`/products/${foundProduct.id}`, { state: { products: foundProduct } });
        } else {
            setError(new Error("Product not found"));
        }
    };
 

    useEffect(()=>{
        async function getProducts(){
            setLoading(true)
            try{
            let res=await fetch("https://fakestoreapi.com/products")
            if(res.status===200){
                //extrat json data 
                let products=await res.json()
                //update state
                setProducts(products)
            }else{
                throw new Error("failed to fetch data ");
            }}
            catch(err){
                setError(err)
            }
            finally{
                setLoading(false)
            }}
            getProducts()
    },[])

    if (loading === true) {
        return <h1 className='text-center text-2xl text-blue-200'>Loading...</h1>;
    }
    if (error !== null) {
        return <h1 className='text-center text-2xl text-red-500'>{error.message}</h1>;
    }
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4 mt-10 gap-12 text-center'>
            <form onSubmit={searchProduct} className='col-span-full mb-4 '>
                <input
                    type="text"
                    placeholder="Search products..."
                    className='bg-white p-2 rounded-md w-full border border-gray-300'
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
                <button type="submit" className='bg-blue-500 text-white p-2 rounded-md ml-2'>Search</button>
            </form>
            {products.map(productObj => (
                <div key={productObj.id} className='shadow-md p-10 rounded-2xl bg-gray-300'>
                    <div className='grid' onClick={() => gotoProduct(productObj)}>
                        <img src={productObj.image} alt={productObj.title} className="h-44 object-contain block mx-auto mb-10 cursor-pointer" />
                        <h5 className='text-2xl'>{productObj.title}</h5>
                        <h4 className='text-xl'>Cost  Rs:{productObj.price}</h4>
                        <p className='text-2xl'>{productObj.category}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductsList