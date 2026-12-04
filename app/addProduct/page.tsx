"use client"
import React from "react";
import { useState } from "react";

// Add Product page
export default function ProductAdd() {
  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const brand = formData.get('brand');
    const model = formData.get('model');
    const price = formData.get('price');
    const desc = formData.get('desc');

    callTheAPI(`/api/addProduct?brand=${brand}&model=${model}&price=${price}&desc=${desc}`);
  }

  async function callTheAPI(url: any) {
    const res = await fetch(url);

    if(res.ok){
      console.log("Product went through!");
      setMessage("The device was successfully added!");
    } 
    else {
      console.log("Product did not go through...");
      setMessage("The device could not be added...");
    }
  }

  const [message, setMessage] = useState("");

  return (
    <section className="page">
      <p className="eyebrow"></p>
      <h1>Add Product</h1>
      <p className="description">
        Add a new device for us to sell here!
      </p>
      
      <div className="card">
          <form id="newProduct" onSubmit={handleSubmit}>
            <label htmlFor="brand"> 
              <strong>Enter the product's <em>brand</em> </strong> 
              <small>e.g. Apple, Dell</small> 
            </label> <br></br>
            <input type="text" id="brand" name="brand" size={40} required></input> <br></br>

            <br></br> <br></br>
            
            <label htmlFor="model"> 
              <strong>Enter the product's <em>model</em> </strong> 
              <small>e.g. iPhone 13 Pro, XPS 13</small> 
            </label> <br></br>
            <input type="text" id="model" name="model" size={40} required></input> <br></br>

            <br></br> <br></br>

            <label htmlFor="price"> 
              <strong>Enter the product's <em>price</em> </strong>
              <small>e.g. 899.99, 1299.99</small> 
            </label> <br></br>
            <input type="text" id="price" name="price" size={40} required></input> <br></br>

            <br></br> <br></br>

            <label htmlFor="desc"> 
              <strong>Enter the product's <em>description</em> </strong> 
              <small>e.g. Apple smartphone, Dell laptop</small>
            </label> <br></br>
            <input type="text" id="desc" name="desc" size={40} required></input> <br></br>

            <br></br> <br></br>

            <button type="submit">Add Product</button>
          </form>
      </div>

      <h2>{message}</h2>
      
      <div style={{ height: "40px" }} />

      </section>
  );
}