import React, { useState, useEffect} from 'react'
import Carousel from '../components/Carousel'

const Homepage = () => {

    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {
            setProducts(data)
            console.log(data)
        })

        .catch(error => {
            console.error('Error fetching data', error)
        })
    }, [])

  return (
    <div>
        <h1>Fake Store</h1>

        <Carousel products={products} itemsPerSlide={4} />
        <Carousel products={products} itemsPerSlide={3} />
        <Carousel products={products} itemsPerSlide={5} />
        <Carousel products={products} itemsPerSlide={2} />
    </div>
  )
}

export default Homepage