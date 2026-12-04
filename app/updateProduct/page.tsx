// Product page to update existing product
"use client"
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function UpdateProduct() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [product, setProduct] = useState<any>(null);
  useEffect(() => {
    async function fetchProduct() {
    const res = await fetch(`/api/getSingleProduct?id=${id}`);
    const data = await res.json();
  
    setProduct(data);
  }
  fetchProduct();
  }, []);

  // Handling form data
  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
      e.preventDefault();
  
      const formData = new FormData(e.currentTarget);
  
      let brand = formData.get('brand');
      if(brand === "") {
        brand = product.brand;
      }

      let model = formData.get('model');
      if(model === "") {
        model = product.model;
      }

      let price = formData.get('price');
      if(price === "") {
        price = product.price;
      }

      let desc = formData.get('desc');
      if(desc === "") {
        desc = product.description;
      }

      if(brand === product.brand && model === product.model && price === product.price && desc === product.description) {
        setMessage("No new details to update!");
      }
      else {
        callTheAPI(`/api/updateProduct?id=${id}&brand=${brand}&model=${model}&price=${price}&desc=${desc}`);
      }
    }
    
    async function callTheAPI(url: any) {
      const res = await fetch(url);
  
      if(res.ok){
        console.log("Product was updated!");
        setMessage("The device was successfully updated! Refresh the page to see!");
      } 
      else {
        console.log("Product was not updated...");
        setMessage("The device could not be updated...");
    }
  }
  
  const [message, setMessage] = useState("");
  
  return (
    <section className="page">
      <p className="eyebrow"></p>

      <h1>Update Product</h1>
      <p className="description">
        Update a product's details here! Leave a field blank if you want to leave it the same.
      </p>

      <div className="card">
        <a href={`/singleProduct?id=${id}`}>Return to the product's page</a>
        <br></br> <br></br> 
        <form onSubmit={handleSubmit}>
            {product ? (
            <>
            <h2>Current Brand: {product.brand}</h2>
            <label htmlFor="brand"> 
              Enter its new <strong>brand</strong>
            </label> <br></br>
            <input type="text" id="brand" name="brand" size={40}></input>

            <br></br> <br></br>

            <h2>Current Model: {product.model}</h2>
            <label htmlFor="model"> 
              Enter its new <strong>model</strong>
            </label> <br></br>
            <input type="text" id="model" name="model" size={40}></input>

            <br></br> <br></br>

            <h2>Current Price: {product.price}</h2>
            <label htmlFor="price"> 
              Enter its new <strong>price</strong>
            </label> <br></br>
            <input type="text" id="price" name="price" size={40}></input>

            <br></br> <br></br>

            <h2>Current Description: {product.description}</h2>
            <label htmlFor="desc"> 
              Enter its new <strong>description</strong>
            </label> <br></br>
            <input type="text" id="desc" name="desc" size={40}></input>

            <br></br> <br></br>

            <button type="submit">Update Product</button>
            </>
            ) : (
            <p>Product not found :&#40;</p>
            )}
        </form>
      </div>

      <h2>{message}</h2>

      <div style={{ height: "40px" }} />

      </section>
  );
}