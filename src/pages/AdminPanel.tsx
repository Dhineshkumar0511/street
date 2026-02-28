import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Users,
  Store,
  Package,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search,
  MoreHorizontal,
  Eye,
  Flag,
  Shield,
  TrendingUp,
  FileText,
} from "lucide-react";
import { mockSuppliers, mockProducts } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

interface User {
  id: string;
  name: string;
  type: "vendor" | "supplier";
  email: string;
  phone: string;
  status: "active" | "pending" | "suspended";
  joinDate: string;
  totalOrders: number;
  rating?: number;
}

interface Report {
  id: string;
  reportedBy: string;
  reportedUser: string;
  reason: string;
  description: string;
  status: "pending" | "resolved" | "dismissed";
  date: string;
}

const AdminPanel = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("overview");
  const { toast } = useToast();

  // Mock data for admin panel
  const mockUsers: User[] = [
    {
      id: "u1",
      name: "Rajesh Kumar",
      type: "vendor",
      email: "rajesh@example.com",
      phone: "+91 98765 43210",
      status: "active",
      joinDate: "2024-01-15",
      totalOrders: 45,
    },
    {
      id: "u2",
      name: "Ram Vegetables",
      type: "supplier",
      email: "ram@vegetables.com",
      phone: "+91 98765 43211",
      status: "pending",
      joinDate: "2024-01-20",
      totalOrders: 23,
      rating: 4.5,
    },
    {
      id: "u3",
      name: "Mumbai Vada Pav",
      type: "vendor",
      email: "mumbai@vadapav.com",
      phone: "+91 98765 43212",
      status: "active",
      joinDate: "2024-01-18",
      totalOrders: 67,
    },
  ];

  const mockReports: Report[] = [
    {
      id: "r1",
      reportedBy: "Rajesh Kumar",
      reportedUser: "Fake Supplier Co.",
      reason: "Fake supplier",
      description: "This supplier never delivered the ordered items and is not responding to calls.",
      status: "pending",
      date: "2024-01-20",
    },
    {
      id: "r2",
      reportedBy: "Street Food King",
      reportedUser: "Quality Issues Store",
      reason: "Poor quality",
      description: "Delivered rotten vegetables multiple times.",
      status: "resolved",
      date: "2024-01-18",
    },
  ];

  const pendingSuppliers = mockUsers.filter(u => u.type === "supplier" && u.status === "pending");
  const flaggedListings = mockProducts.filter((_, index) => index < 2); // Mock flagged listings

  const handleApproveSupplier = (supplierId: string) => {
    toast({
      title: "Supplier Approved",
      description: "The supplier has been approved and can now start accepting orders.",
    });
  };

  const handleRejectSupplier = (supplierId: string) => {
    toast({
      title: "Supplier Rejected",
      description: "The supplier application has been rejected.",
    });
  };

  const handleSuspendUser = (userId: string) => {
    toast({
      title: "User Suspended",
      description: "The user account has been suspended.",
    });
  };

  const handleResolveReport = (reportId: string, action: "resolve" | "dismiss") => {
    toast({
      title: action === "resolve" ? "Report Resolved" : "Report Dismissed",
      description: `The report has been ${action}d successfully.`,
    });
  };

  const stats = [
    {
      title: "Total Users",
      value: "1,547",
      icon: Users,
      change: "+12%",
      color: "text-blue-600",
    },
    {
      title: "Active Suppliers",
      value: "287",
      icon: Store,
      change: "+8%",
      color: "text-green-600",
    },
    {
      title: "Total Products",
      value: "12,453",
      icon: Package,
      change: "+15%",
      color: "text-purple-600",
    },
    {
      title: "Pending Reports",
      value: "23",
      icon: AlertTriangle,
      change: "-5%",
      color: "text-orange-600",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
        <p className="text-muted-foreground">Manage users, suppliers, and platform operations</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-soft transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={`text-sm ${stat.color}`}>{stat.change} from last month</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color.split('-')[1]}-100`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
          <TabsTrigger value="listings">Listings</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pending Approvals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Pending Supplier Approvals</span>
                  <Badge variant="secondary">{pendingSuppliers.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingSuppliers.map((supplier) => (
                  <div key={supplier.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{supplier.name}</p>
                      <p className="text-sm text-muted-foreground">{supplier.email}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleApproveSupplier(supplier.id)}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRejectSupplier(supplier.id)}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Flag className="h-5 w-5" />
                  <span>Recent Reports</span>
                  <Badge variant="secondary">{mockReports.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockReports.slice(0, 3).map((report) => (
                  <div key={report.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{report.reason}</p>
                      <Badge 
                        variant={
                          report.status === "pending" ? "outline" :
                          report.status === "resolved" ? "default" : "secondary"
                        }
                      >
                        {report.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {report.reportedBy} reported {report.reportedUser}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>
                      <Badge variant={user.type === "vendor" ? "default" : "secondary"}>
                        {user.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>{user.email}</p>
                        <p className="text-muted-foreground">{user.phone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          user.status === "active" ? "default" :
                          user.status === "pending" ? "secondary" : "destructive"
                        }
                      >
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{user.joinDate}</TableCell>
                    <TableCell>{user.totalOrders}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleSuspendUser(user.id)}>
                            <XCircle className="h-4 w-4 mr-2" />
                            Suspend User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Suppliers Tab */}
        <TabsContent value="suppliers" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockSuppliers.map((supplier) => (
              <Card key={supplier.id} className="hover:shadow-soft transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-warm rounded-lg flex items-center justify-center text-xl">
                        {supplier.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold">{supplier.name}</h3>
                        <p className="text-sm text-muted-foreground">{supplier.address}</p>
                      </div>
                    </div>
                    <Badge variant={supplier.verified ? "default" : "secondary"}>
                      {supplier.verified ? "Verified" : "Pending"}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rating:</span>
                      <span>{supplier.rating}/5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Orders:</span>
                      <span>{supplier.totalOrders}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Distance:</span>
                      <span>{supplier.distance}km</span>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <FileText className="h-4 w-4 mr-2" />
                      Documents
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Listings Tab */}
        <TabsContent value="listings" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Flagged Listings</h2>
            <Badge variant="secondary">{flaggedListings.length} flagged</Badge>
          </div>

          <div className="space-y-4">
            {flaggedListings.map((product) => (
              <Card key={product.id} className="hover:shadow-soft transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-warm rounded-lg flex items-center justify-center text-2xl">
                        {product.image}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{product.name}</h3>
                        <p className="text-muted-foreground">{product.description}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="font-medium">₹{product.price}/{product.unit}</span>
                          <Badge variant="outline">{product.category}</Badge>
                          <span className="text-sm text-muted-foreground">
                            By: {product.supplier.name}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Review
                      </Button>
                      <Button variant="outline" size="sm">
                        <XCircle className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                      <Button variant="warm" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reported By</TableHead>
                  <TableHead>Reported User</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.reportedBy}</TableCell>
                    <TableCell>{report.reportedUser}</TableCell>
                    <TableCell>{report.reason}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          report.status === "pending" ? "outline" :
                          report.status === "resolved" ? "default" : "secondary"
                        }
                      >
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{report.date}</TableCell>
                    <TableCell>
                      {report.status === "pending" && (
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleResolveReport(report.id, "resolve")}
                          >
                            Resolve
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleResolveReport(report.id, "dismiss")}
                          >
                            Dismiss
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminPanel;