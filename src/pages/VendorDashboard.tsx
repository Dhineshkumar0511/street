import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard } from "@/components/ProductCard";
import { SupplierCard } from "@/components/SupplierCard";
import {
  ShoppingCart,
  TrendingUp,
  Clock,
  Star,
  Heart,
  RotateCcw,
  Plus,
  AlertTriangle,
} from "lucide-react";
import { mockOrders, mockProducts, mockSuppliers } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const VendorDashboard = () => {
  const [favorites] = useState(["1", "3", "5"]); // Mock favorite product IDs
  const { toast } = useToast();

  const recentOrders = mockOrders.slice(0, 3);
  const favoriteProducts = mockProducts.filter(p => favorites.includes(p.id));
  const savedSuppliers = mockSuppliers.slice(0, 2);
  
  // Calculate monthly spending
  const monthlySpending = mockOrders.reduce((total, order) => total + order.total, 0);
  const pendingOrders = mockOrders.filter(order => order.status === "pending").length;

  const handleReorder = (orderId: string) => {
    toast({
      title: "Order Added to Cart",
      description: "All items from this order have been added to your cart.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Vendor Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Rajesh! Here's your business overview.</p>
          </div>
          <Link to="/browse">
            <Button variant="warm" size="lg">
              <Plus className="h-4 w-4 mr-2" />
              New Order
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Spending</p>
                <p className="text-2xl font-bold">₹{monthlySpending.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">{mockOrders.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Orders</p>
                <p className="text-2xl font-bold">{pendingOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Saved Items</p>
                <p className="text-2xl font-bold">{favorites.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="recent-orders" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recent-orders">Recent Orders</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="suppliers">Saved Suppliers</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        {/* Recent Orders Tab */}
        <TabsContent value="recent-orders" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent Orders</h2>
            <Link to="/orders">
              <Button variant="outline">View All Orders</Button>
            </Link>
          </div>

          <div className="space-y-4">
            {recentOrders.map((order) => (
              <Card key={order.id} className="hover:shadow-soft transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <ShoppingCart className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Order #{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        variant={
                          order.status === "delivered" ? "default" : 
                          order.status === "confirmed" ? "secondary" : 
                          order.status === "pending" ? "outline" : "destructive"
                        }
                      >
                        {order.status}
                      </Badge>
                      <span className="font-semibold">₹{order.total}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{item.name} x {item.quantity}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <span className="text-sm text-muted-foreground">
                      From: {order.supplier.name}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleReorder(order.id)}
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reorder
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Favorites Tab */}
        <TabsContent value="favorites" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Favorite Products</h2>
            <Link to="/browse">
              <Button variant="outline">Browse More</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={true}
              />
            ))}
          </div>
        </TabsContent>

        {/* Saved Suppliers Tab */}
        <TabsContent value="suppliers" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Saved Suppliers</h2>
            <Link to="/browse">
              <Button variant="outline">Find More Suppliers</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {savedSuppliers.map((supplier) => (
              <SupplierCard key={supplier.id} supplier={supplier} />
            ))}
          </div>
        </TabsContent>

        {/* Alerts Tab */}
        <TabsContent value="alerts" className="space-y-6">
          <h2 className="text-xl font-semibold">Inventory Alerts</h2>
          
          <div className="space-y-4">
            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-orange-800">Low Stock Alert</p>
                    <p className="text-sm text-orange-700">
                      Fresh Tomatoes are running low. Only 2kg left in your regular order.
                    </p>
                    <Link to="/browse?search=tomatoes" className="inline-block mt-2">
                      <Button variant="outline" size="sm">
                        Reorder Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <Star className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-blue-800">New Supplier Available</p>
                    <p className="text-sm text-blue-700">
                      "Fresh Valley Produce" is now delivering in your area with great prices on vegetables.
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      View Supplier
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VendorDashboard;