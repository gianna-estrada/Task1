import { NextRequest, NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";
export async function GET(request: NextRequest) {
  try {
    await authenticate();
    const { searchParams } = new URL(request.url);
    
    // Extract the variables
    const id = request.nextUrl.searchParams.get("id");
    const brand = searchParams.get("brand");
    const model = searchParams.get("model");
    const desc = searchParams.get("desc");
    const price = searchParams.get("price");
    // check they exist
    if (!id) {
        return NextResponse.json(
            { error: "ID is required" },
            { status: 400 }
        );
    }

    if (!brand || !desc || !model || price === null || price.trim() === "") {
      return NextResponse.json(
        { error: "Name, model, description and price are required" },
        { status: 400 }
      );
    }

    const editedProduct = {
      brand,
      model,
      price: price,
      description: desc
    };

    const updatedProduct = await db.collection("products").update(
        id,
        editedProduct
    );
    // send the OK back to the client with the created product
    return NextResponse.json(updatedProduct, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}