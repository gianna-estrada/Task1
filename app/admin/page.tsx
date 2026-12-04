"use client"
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

// load Plotly dynamically to counter self not defined error
const Plot = dynamic(() => import("react-plotly.js"), {
    ssr: false, //prevents Plotly from loading during server-side rendering
});

interface Product {
    id: string;
    brand: string;
    model: string;
    price: string;
    description: string;
}

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    useEffect(() => {
        async function fetchProducts() {
            const res = await fetch('/api/getProducts');

            const data = await res.json();

            setProducts(data);
        }
        fetchProducts();
    }, []);

    const laptops = products.filter((product: any) =>
        product.description.toLowerCase().includes("laptop")
    );

    const laptopCounts = laptops.reduce((counts: any, product: any) => {
        counts[product.brand] = (counts[product.brand] || 0) + 1;

        return counts;
    }, {} as Record<string, number>);

    const brands = Object.keys(laptopCounts);
    const counts = Object.values(laptopCounts);
    
    const barChartData = [
        {
            x: brands,
            y: counts,
            type: "bar" as const,
        },
    ];

    const lineChartData = Object.entries(laptopCounts).map(
        ([brand, total]) => ({
            brand,
            total
        })
    );

    return (
    <section className="page">
        <p className="eyebrow"></p>
    
        <h1>Admin</h1>
        <p className="description">
            View statistics on the products!
        </p>

        <div className="card">
            <h2>Total Laptops Per Brand</h2>

            <Plot
             data={barChartData}
             layout={{
                title: { text: "Number of Laptops in a Brand"},
                autosize: true,
             }}
             style={{ width: "100%", height: "500px" }}
             useResizeHandler={true}
             >
            </Plot>

             <br></br><br></br>
             
             <ResponsiveContainer width="100%" height={500}>
                <LineChart
                data={lineChartData}
                margin={{ // empty space around the graph
                    top: 10,
                    right: 30,
                    left: 20,
                    bottom: 100,
                }}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="brand"
                    />

                    <YAxis
                        label={{
                            value: "Number of Laptops",
                            angle: -90,
                            position: "insideLeft",
                        }}
                    />

                    <Tooltip/>

                    <Legend />

                    <Line
                        type="monotone"
                        dataKey="total"
                        stroke="#2563eb"
                        strokeWidth={3}
                        dot={{ r: 5 }}
                        activeDot={{ r: 8 }}
                        name="Laptops in Stock"
                    />
                </LineChart>
            </ResponsiveContainer>

        </div>

        <div style={{ height: "40px" }} />
    </section>
    )
}