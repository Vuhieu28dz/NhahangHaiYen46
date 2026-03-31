"use client"

import NavBar from "@/components/Bars/NavBar";
import { createClient } from "@/lib/supabase/client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Menuitems {
    name: string,
    description: string,
    image_url?: string,
    badge?: string[] | null,
    tags?: string[] | null,
    price: number,
    stock?: number,
    discounted_price?: number,
    rating?: number,
    review_count?: number,
}

export default function Food(){
    const supabase = createClient();
    const [loading, setLoading] = useState<boolean>(true);
    const [error , setError] = useState<string | null>(null);
    const [menu, setMenu] = useState<Menuitems[]>([]);

    useEffect(() => {
        async function fetchMenu() {
            try {
                const { data, error } = await supabase.from("food").select("*");
                if (error) throw error;
                setMenu(data);
            } catch (error) {
                setError("Failed to load menu items. Please try again later.");
            } finally {
                setLoading(false);
            }
        }

        fetchMenu();
    }, [])

    if (loading) {
           return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br full-screen from-green-900 to-green-700">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-2xl text-white font-bold">Loading...</p>
        </motion.div>
      </div>
    )
   
    }

    return (
        <div className="min-h-screen w-full bg-white ">
            <NavBar />
            <div className="mt-20 min-h-screen max-w-full">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-green-900">
                        Các món ăn ngon tại nhà hàng HảiYến 46
                    </h1>
                </div>

                <div>
                    {menu.map((item, key) => (
                        <div key={key} className="flex flex-col md:flex-row items-center bg-green-100 rounded-lg shadow-md p-4 m-4">
                            <img src={item.image_url} alt={item.name} className="w-full md:w-48 h-48 object-cover rounded-lg mb-4 md:mb-0 md:mr-4" />
                            <div>
                                <h2 className="text-xl font-bold text-green-900">{item.name}</h2>
                                <p className="text-gray-600">{item.description}</p>
                                <p className="text-lg font-bold text-green-700">${item.price.toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}