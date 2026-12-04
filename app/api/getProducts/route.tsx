import { NextResponse } from "next/server";
import { db, authenticate } from "@/lib/database";

export async function GET() {
    await authenticate();
    const collection = db.collection('products');

    const findResult = await collection.getFullList();

    console.log('Found documents =>', findResult);

    return NextResponse.json(findResult);
}