import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, ShoppingBag, ShoppingCart, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";

type Product = {
  id: number;
  name: string;
  discount: number;
  price: number;
  original: number;
  category: string;
  badge?: string;
  emoji: string;
};

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Vitamin C 1000mg",
    discount: 40,
    price: 199,
    original: 329,
    category: "Vitamins",
    badge: "Best Seller",
    emoji: "🍊",
  },
  {
    id: 2,
    name: "Omega-3 Fish Oil",
    discount: 35,
    price: 449,
    original: 699,
    category: "Vitamins",
    badge: "Popular",
    emoji: "🐟",
  },
  {
    id: 3,
    name: "Multivitamin Pack",
    discount: 50,
    price: 299,
    original: 599,
    category: "Vitamins",
    badge: "50% OFF!",
    emoji: "💊",
  },
  {
    id: 4,
    name: "Blood Pressure Monitor",
    discount: 25,
    price: 1499,
    original: 1999,
    category: "Devices",
    badge: "Limited Stock",
    emoji: "🩺",
  },
  {
    id: 5,
    name: "Digital Thermometer",
    discount: 30,
    price: 299,
    original: 429,
    category: "Devices",
    emoji: "🌡️",
  },
  {
    id: 6,
    name: "Glucose Test Strips",
    discount: 20,
    price: 349,
    original: 439,
    category: "Devices",
    badge: "Expiring Soon",
    emoji: "🩸",
  },
  {
    id: 7,
    name: "First Aid Kit",
    discount: 15,
    price: 549,
    original: 649,
    category: "First Aid",
    emoji: "🏥",
  },
  {
    id: 8,
    name: "Bandage Roll Pack",
    discount: 10,
    price: 99,
    original: 109,
    category: "First Aid",
    emoji: "🩹",
  },
  {
    id: 9,
    name: "Paracetamol 500mg",
    discount: 5,
    price: 49,
    original: 52,
    category: "Prescription",
    badge: "Rx Required",
    emoji: "💉",
  },
  {
    id: 10,
    name: "Metformin 500mg",
    discount: 8,
    price: 89,
    original: 97,
    category: "Prescription",
    badge: "Rx Required",
    emoji: "💊",
  },
];

function CountdownTimer() {
  const [seconds, setSeconds] = useState(3600 * 4 + 23 * 60 + 45);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return (
    <div className="flex items-center gap-2 text-white">
      <Clock className="w-4 h-4" />
      <span className="font-mono font-bold">
        {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}:
        {String(s).padStart(2, "0")}
      </span>
      <span className="text-white/80 text-sm">remaining</span>
    </div>
  );
}

export default function MedicineShopPage() {
  const [cart, setCart] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("all");

  function addToCart(id: number) {
    setCart((prev) => [...prev, id]);
    const p = PRODUCTS.find((p) => p.id === id);
    toast.success(`${p?.emoji} ${p?.name} added to cart!`);
  }

  const filteredProducts =
    activeTab === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
          <div className="container mx-auto px-4 py-10">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Badge className="bg-white text-orange-600 font-bold text-sm mb-3">
                🔥 MEGA HEALTH SALE
              </Badge>
              <h1 className="text-4xl md:text-5xl font-black mb-2">
                Up to 60% OFF
              </h1>
              <p className="text-white/90 text-lg mb-4">
                On medicines, health devices & wellness products
              </p>
              <CountdownTimer />
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 space-y-6">
          {/* Cart indicator */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-orange-500" />
              <h2 className="font-bold text-xl">Shop Products</h2>
            </div>
            <Button
              variant="outline"
              className="gap-2 relative"
              data-ocid="medicine_shop.button"
            >
              <ShoppingCart className="w-4 h-4" />
              Cart
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </Button>
          </div>

          {/* Category Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            data-ocid="medicine_shop.tab"
          >
            <TabsList className="flex-wrap h-auto">
              <TabsTrigger value="all" data-ocid="medicine_shop.tab">
                All
              </TabsTrigger>
              <TabsTrigger value="Vitamins" data-ocid="medicine_shop.tab">
                Vitamins
              </TabsTrigger>
              <TabsTrigger value="Devices" data-ocid="medicine_shop.tab">
                Devices
              </TabsTrigger>
              <TabsTrigger value="First Aid" data-ocid="medicine_shop.tab">
                First Aid
              </TabsTrigger>
              <TabsTrigger value="Prescription" data-ocid="medicine_shop.tab">
                Prescription
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    data-ocid={`medicine_shop.item.${i + 1}`}
                  >
                    <Card className="overflow-hidden hover:shadow-card transition-shadow">
                      <CardContent className="p-0">
                        {/* Offer banner */}
                        <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 border-b border-orange-100">
                          <div className="flex items-center justify-between">
                            <span className="text-4xl">{product.emoji}</span>
                            <div className="text-right">
                              <Badge className="bg-red-500 text-white font-bold">
                                {product.discount}% OFF
                              </Badge>
                              {product.badge && (
                                <div className="mt-1">
                                  <Badge
                                    variant="outline"
                                    className="text-xs border-orange-300 text-orange-600"
                                  >
                                    <Tag className="w-3 h-3 mr-1" />
                                    {product.badge}
                                  </Badge>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold mb-2">{product.name}</h3>
                          <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-2xl font-black text-foreground">
                              ₹{product.price}
                            </span>
                            <span className="text-sm text-muted-foreground line-through">
                              ₹{product.original}
                            </span>
                            <span className="text-sm text-green-600 font-semibold">
                              Save ₹{product.original - product.price}
                            </span>
                          </div>
                          <Button
                            className="w-full gap-2 bg-orange-500 hover:bg-orange-600 text-white border-0"
                            onClick={() => addToCart(product.id)}
                            data-ocid="medicine_shop.primary_button"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            Add to Cart
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
