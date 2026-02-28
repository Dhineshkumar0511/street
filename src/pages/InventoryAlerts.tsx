import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  AlertTriangle,
  Bell,
  Settings,
  Package,
  TrendingDown,
  ShoppingCart,
  Clock,
} from "lucide-react";
import { mockProducts } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const InventoryAlerts = () => {
  const [alertSettings, setAlertSettings] = useState({
    lowStock: true,
    priceChanges: true,
    newSuppliers: true,
    outOfStock: true,
    weeklyReport: false,
  });
  const [stockThreshold, setStockThreshold] = useState(20);
  const { toast } = useToast();

  // Mock alerts data
  const alerts = [
    {
      id: "1",
      type: "low_stock",
      title: "Low Stock Alert",
      message: "Fresh Tomatoes are running low. Only 15kg remaining.",
      productId: "1",
      severity: "warning",
      timestamp: "2 hours ago",
      action: "Reorder",
    },
    {
      id: "2",
      type: "out_of_stock",
      title: "Out of Stock",
      message: "Green Chilies from Ram Vegetables are currently out of stock.",
      productId: "6",
      severity: "critical",
      timestamp: "4 hours ago",
      action: "Find Alternative",
    },
    {
      id: "3",
      type: "price_change",
      title: "Price Update",
      message: "Basmati Rice price increased by ₹5/kg at Grain Hub.",
      productId: "3",
      severity: "info",
      timestamp: "1 day ago",
      action: "Compare Prices",
    },
    {
      id: "4",
      type: "new_supplier",
      title: "New Supplier Available",
      message: "Fresh Valley Produce is now delivering in your area.",
      productId: null,
      severity: "info",
      timestamp: "2 days ago",
      action: "View Supplier",
    },
  ];

  const lowStockProducts = mockProducts.filter(p => p.stock < stockThreshold);

  const handleAlertAction = (alertId: string, action: string) => {
    toast({
      title: "Action Taken",
      description: `${action} action has been executed for this alert.`,
    });
  };

  const handleUpdateSettings = () => {
    toast({
      title: "Settings Updated",
      description: "Your alert preferences have been saved successfully.",
    });
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "low_stock":
      case "out_of_stock":
        return <Package className="h-5 w-5" />;
      case "price_change":
        return <TrendingDown className="h-5 w-5" />;
      case "new_supplier":
        return <Bell className="h-5 w-5" />;
      default:
        return <AlertTriangle className="h-5 w-5" />;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-red-200 bg-red-50";
      case "warning":
        return "border-orange-200 bg-orange-50";
      case "info":
        return "border-blue-200 bg-blue-50";
      default:
        return "border-gray-200 bg-gray-50";
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge className="bg-red-100 text-red-700">Critical</Badge>;
      case "warning":
        return <Badge className="bg-orange-100 text-orange-700">Warning</Badge>;
      case "info":
        return <Badge className="bg-blue-100 text-blue-700">Info</Badge>;
      default:
        return <Badge variant="outline">Normal</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Inventory Alerts</h1>
        <p className="text-muted-foreground">Stay informed about your stock levels and supplier updates</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold">{alerts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Package className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <p className="text-2xl font-bold">{lowStockProducts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recent Updates</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bell className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Notifications</p>
                <p className="text-2xl font-bold">5</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Alerts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Active Alerts</h2>
            <Button variant="outline" size="sm">
              Mark All as Read
            </Button>
          </div>

          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card key={alert.id} className={`${getAlertColor(alert.severity)} hover:shadow-soft transition-all duration-200`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${
                        alert.severity === "critical" ? "bg-red-200" :
                        alert.severity === "warning" ? "bg-orange-200" : "bg-blue-200"
                      }`}>
                        {getAlertIcon(alert.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{alert.title}</h3>
                          {getSeverityBadge(alert.severity)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                        <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleAlertAction(alert.id, alert.action)}
                    >
                      {alert.action}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Low Stock Products */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Low Stock Products</h2>
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-soft transition-all duration-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-warm rounded-lg flex items-center justify-center text-xl">
                          {product.image}
                        </div>
                        <div>
                          <h3 className="font-medium">{product.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Only {product.stock} {product.unit} remaining
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-orange-600">
                          Low Stock
                        </Badge>
                        <Link to={`/browse?search=${product.name}`}>
                          <Button variant="warm" size="sm">
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Reorder
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Alert Settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>Alert Settings</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="low-stock" className="text-sm">Low Stock Alerts</Label>
                  <Switch
                    id="low-stock"
                    checked={alertSettings.lowStock}
                    onCheckedChange={(checked) => 
                      setAlertSettings(prev => ({ ...prev, lowStock: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="price-changes" className="text-sm">Price Change Alerts</Label>
                  <Switch
                    id="price-changes"
                    checked={alertSettings.priceChanges}
                    onCheckedChange={(checked) => 
                      setAlertSettings(prev => ({ ...prev, priceChanges: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="new-suppliers" className="text-sm">New Supplier Alerts</Label>
                  <Switch
                    id="new-suppliers"
                    checked={alertSettings.newSuppliers}
                    onCheckedChange={(checked) => 
                      setAlertSettings(prev => ({ ...prev, newSuppliers: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="out-of-stock" className="text-sm">Out of Stock Alerts</Label>
                  <Switch
                    id="out-of-stock"
                    checked={alertSettings.outOfStock}
                    onCheckedChange={(checked) => 
                      setAlertSettings(prev => ({ ...prev, outOfStock: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="weekly-report" className="text-sm">Weekly Summary</Label>
                  <Switch
                    id="weekly-report"
                    checked={alertSettings.weeklyReport}
                    onCheckedChange={(checked) => 
                      setAlertSettings(prev => ({ ...prev, weeklyReport: checked }))
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="stock-threshold" className="text-sm">Low Stock Threshold</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id="stock-threshold"
                    type="number"
                    value={stockThreshold}
                    onChange={(e) => setStockThreshold(parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-sm text-muted-foreground">units</span>
                </div>
              </div>

              <Button onClick={handleUpdateSettings} className="w-full" variant="warm">
                Save Settings
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/browse" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Browse Products
                </Button>
              </Link>
              <Link to="/vendor-dashboard" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-2" />
                  View Dashboard
                </Button>
              </Link>
              <Link to="/orders" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Order History
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InventoryAlerts;