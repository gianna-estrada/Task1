"use client"
import { useEffect, useState } from "react";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        async function fetchProducts() {
            const res = await fetch('/api/getProducts');

            const data = await res.json();

            setProducts(data);
        }
        fetchProducts();
    }, []);

    return (
        <section className="products">
            <p className="eyebrow"></p>
            <h1>Products</h1>
            <p className="description">
                Have a look at all the devices we offer!
            </p>

            {products.map((product: any) => (
                <div className="card" key={product.id}>
                    <div className="card-content">
                        <div className="card-details">
                            <h3>{product.model}</h3>
                            <p>€{product.price}</p>

                            <a href={`/singleProduct?id=${product.id}`}>
                                View Item
                            </a>
                        </div>

                        {product.image && (
                            <img
                                src={product.image}
                                width="100"
                                height="100"
                                alt={product.model}
                            />
                        )}
                    </div>
                </div>
            ))}

            <div style={{ height: "40px" }} />
        </section>
    );
}