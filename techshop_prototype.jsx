import { useState } from "react";
import { ShoppingCart, Laptop, Smartphone, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TechShop() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Laptop Dell XPS 15", price: 250000, category: "Computer", icon: <Laptop /> },
    { id: 2, name: "iPhone 15 Pro Max", price: 350000, category: "Smartphone", icon: <Smartphone /> },
    { id: 3, name: "Logitech G502 Mouse", price: 12000, category: "Accessory", icon: <Headphones /> },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Tech Shop" className="w-12 h-12" />
          <h1 className="text-2xl font-bold text-blue-600">Tech Shop</h1>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <ShoppingCart /> ({cart.length})
        </Button>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white text-center py-16">
        <h2 className="text-4xl font-bold">Bienvenue chez Tech Shop</h2>
        <p className="mt-2 text-lg">Tout pour vos PC, smartphones et accessoires</p>
        <Button className="mt-4 bg-orange-500 hover:bg-orange-600">Découvrir les Produits</Button>
      </section>

      {/* Products */}
      <main className="p-6 grid md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="shadow-lg rounded-2xl">
            <CardContent className="flex flex-col items-center p-6">
              <div className="text-blue-600 text-5xl mb-4">{product.icon}</div>
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-500">{product.price} DA</p>
              <Button onClick={() => addToCart(product)} className="mt-4 w-full bg-green-600 hover:bg-green-700">
                Ajouter au Panier
              </Button>
            </CardContent>
          </Card>
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center p-4 mt-6">
        <p>© 2025 Tech Shop - Bilar Informatique</p>
      </footer>
    </div>
  );
}
