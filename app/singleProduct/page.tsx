// Single Product page
"use client"
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function OneProduct() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const router = useRouter();

  const [product, setProduct] = useState<any>(null);
  useEffect(() => {
    async function fetchProduct() {
      const res = await fetch(`/api/getSingleProduct?id=${id}`);
      const data = await res.json();
  
      setProduct(data);
    }
    fetchProduct();
  }, []);

  async function deleteProduct() {
    const res = await fetch(`/api/deleteProduct?id=${id}`);

    if(res.ok) {
      console.log("Product was deleted!");
      router.push("/products");
    }
    else {
      console.log("Product could not be deleted...");
      setMessage("The device could not be deleted...");
    }
  }

  const [message, setMessage] = useState("");
  
  return (
    <section className="page">
      <p className="eyebrow"></p>

      <h1>View Product</h1>
      <p className="description">
        View a selected product's details!
      </p>

      <div className="card">
        <a href="/products">Return to all products page</a>
        <br></br> <br></br>

        {product ? (
          <>
          <h2>{product.brand} - {product.model}</h2>
          <p><strong>{product.description}</strong> </p>
          <p>This product is worth <strong>€{product.price}</strong></p>          
          {product.image && (
            <img src={product.image} width={300}></img>
          )} 
          <br></br> <br></br>
          <a href={`/updateProduct?id=${product.id}`}>
            Edit Item
          </a>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <Link
          href={"#"}
          onClick={(e) => {
            e.preventDefault();
            deleteProduct();
          }}>
            Delete Item
          </Link>
          </>
        ) : (
          <p>Product not found :&#40;</p>
        )}
      </div>

      <h2>{message}</h2>

      <div style={{ height: "40px" }} />
      
      </section>
  );
}