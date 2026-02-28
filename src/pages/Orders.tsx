import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ShoppingCart,
  Search,
  Filter,
  MapPin,
  Clock,
  Phone,
  RotateCcw,
  Eye,
  Package,
  Truck,
  CheckCircle,
} from "lucide-react";
import { mockOrders, Order } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { toast } = useToast();

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.supplier.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const ordersByStatus = {
    all: filteredOrders,
    pending: filteredOrders.filter(o => o.status === "pending"),
    confirmed: filteredOrders.filter(o => o.status === "confirmed"),
    delivered: filteredOrders.filter(o => o.status === "delivered"),
    cancelled: filteredOrders.filter(o => o.status === "cancelled"),
  };

  const handleReorder = (order: Order) => {
    toast({
      title: "Items Added to Cart",
      description: `All items from order #${order.id} have been added to your cart.`,
    });
  };

  const handleTrackOrder = (orderId: string) => {
    toast({
      title: "Order Tracking",
      description: "Order tracking information will be updated shortly.",
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "confirmed":
        return <Package className="h-4 w-4" />;
      case "delivered":
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <ShoppingCart className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-700";
      case "confirmed":
        return "bg-blue-100 text-blue-700";
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Order History</h1>
        <p className="text-muted-foreground">Track and manage all your orders</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by order ID or supplier name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" className="flex items-center space-x-2">
            <span>All</span>
            <Badge variant="secondary">{ordersByStatus.all.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="pending" className="flex items-center space-x-2">
            <span>Pending</span>
            <Badge variant="secondary">{ordersByStatus.pending.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="confirmed" className="flex items-center space-x-2">
            <span>Confirmed</span>
            <Badge variant="secondary">{ordersByStatus.confirmed.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="delivered" className="flex items-center space-x-2">
            <span>Delivered</span>
            <Badge variant="secondary">{ordersByStatus.delivered.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="cancelled" className="flex items-center space-x-2">
            <span>Cancelled</span>
            <Badge variant="secondary">{ordersByStatus.cancelled.length}</Badge>
          </TabsTrigger>
        </TabsList>

        {Object.entries(ordersByStatus).map(([status, orders]) => (
          <TabsContent key={status} value={status} className="space-y-4">
            {orders.length > 0 ? (
              orders.map((order) => (
                <Card key={order.id} className="hover:shadow-soft transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          {getStatusIcon(order.status)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">Order #{order.id}</h3>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getStatusColor(order.status)}>
                          {order.status.toUpperCase()}
                        </Badge>
                        <span className="text-xl font-bold">₹{order.total}</span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-2 mb-4">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span className="flex-1">{item.name}</span>
                          <span className="text-muted-foreground">x {item.quantity}</span>
                          <span className="font-medium w-20 text-right">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Supplier Info */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          From: {order.supplier.name}
                        </span>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedOrder(order)}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-lg">
                            <DialogHeader>
                              <DialogTitle>Order Details #{selectedOrder?.id}</DialogTitle>
                            </DialogHeader>
                            {selectedOrder && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="font-medium">Order Date</p>
                                    <p className="text-muted-foreground">{selectedOrder.date}</p>
                                  </div>
                                  <div>
                                    <p className="font-medium">Status</p>
                                    <Badge className={getStatusColor(selectedOrder.status)}>
                                      {selectedOrder.status.toUpperCase()}
                                    </Badge>
                                  </div>
                                  <div>
                                    <p className="font-medium">Supplier</p>
                                    <p className="text-muted-foreground">{selectedOrder.supplier.name}</p>
                                  </div>
                                  <div>
                                    <p className="font-medium">Total Amount</p>
                                    <p className="font-semibold">₹{selectedOrder.total}</p>
                                  </div>
                                </div>
                                
                                <div>
                                  <p className="font-medium mb-2">Items Ordered</p>
                                  <div className="space-y-2">
                                    {selectedOrder.items.map((item, index) => (
                                      <div key={index} className="flex justify-between text-sm p-2 bg-muted/50 rounded">
                                        <span>{item.name}</span>
                                        <span>x {item.quantity}</span>
                                        <span className="font-medium">₹{item.price * item.quantity}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                
                                {selectedOrder.status !== "delivered" && (
                                  <div className="flex space-x-2">
                                    <Button 
                                      variant="outline" 
                                      className="flex-1"
                                      onClick={() => handleTrackOrder(selectedOrder.id)}
                                    >
                                      <Truck className="h-4 w-4 mr-2" />
                                      Track Order
                                    </Button>
                                    <Button variant="outline">
                                      <Phone className="h-4 w-4 mr-2" />
                                      Call Supplier
                                    </Button>
                                  </div>
                                )}
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        {order.status !== "cancelled" && (
                          <Button 
                            variant="warm" 
                            size="sm"
                            onClick={() => handleReorder(order)}
                          >
                            <RotateCcw className="h-4 w-4 mr-2" />
                            Reorder
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📦</div>
                <h3 className="text-xl font-semibold mb-2">No orders found</h3>
                <p className="text-muted-foreground mb-4">
                  {status === "all" 
                    ? "You haven't placed any orders yet." 
                    : `No ${status} orders found.`}
                </p>
                <Button variant="warm">
                  Start Shopping
                </Button>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default Orders;