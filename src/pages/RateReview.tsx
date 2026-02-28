import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Star,
  ThumbsUp,
  MessageSquare,
  Award,
  TrendingUp,
  ShoppingBag,
  User,
} from "lucide-react";
import { mockReviews, mockOrders, mockSuppliers } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const RateReview = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(mockOrders[0]);
  const { toast } = useToast();

  const deliveredOrders = mockOrders.filter(order => order.status === "delivered");
  const pendingReviews = deliveredOrders.filter(order => 
    !mockReviews.some(review => review.productName === order.items[0]?.name)
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast({
        title: "Rating Required",
        description: "Please select a rating before submitting your review.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Review Submitted",
      description: "Thank you for your feedback! Your review has been submitted successfully.",
    });

    setRating(0);
    setReviewText("");
  };

  const renderStars = (currentRating: number, interactive = false, size = "w-5 h-5") => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1;
      return (
        <Star
          key={index}
          className={`${size} cursor-pointer transition-colors ${
            starValue <= (interactive ? (hoverRating || rating) : currentRating)
              ? "fill-yellow-400 text-yellow-400"
              : "text-muted-foreground"
          }`}
          onClick={interactive ? () => setRating(starValue) : undefined}
          onMouseEnter={interactive ? () => setHoverRating(starValue) : undefined}
          onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
        />
      );
    });
  };

  const supplierStats = mockSuppliers.map(supplier => {
    const supplierReviews = mockReviews.filter(review => 
      mockOrders.some(order => 
        order.supplier.name === supplier.name && 
        order.items.some(item => item.name === review.productName)
      )
    );
    
    const avgRating = supplierReviews.length > 0 
      ? supplierReviews.reduce((sum, review) => sum + review.rating, 0) / supplierReviews.length
      : supplier.rating;

    return {
      ...supplier,
      reviewCount: supplierReviews.length,
      avgRating: Math.round(avgRating * 10) / 10,
      reviews: supplierReviews,
    };
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Ratings & Reviews</h1>
        <p className="text-muted-foreground">Share your experience and help others make better choices</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Reviews Given</p>
                <p className="text-2xl font-bold">{mockReviews.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <MessageSquare className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Reviews</p>
                <p className="text-2xl font-bold">{pendingReviews.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating Given</p>
                <p className="text-2xl font-bold">
                  {mockReviews.length > 0 
                    ? (mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length).toFixed(1)
                    : "0.0"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-soft transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Helpful Reviews</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pending" className="flex items-center space-x-2">
            <span>Pending Reviews</span>
            <Badge variant="secondary">{pendingReviews.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="my-reviews">My Reviews</TabsTrigger>
          <TabsTrigger value="suppliers">Supplier Ratings</TabsTrigger>
        </TabsList>

        {/* Pending Reviews */}
        <TabsContent value="pending" className="space-y-6">
          {pendingReviews.length > 0 ? (
            <div className="space-y-4">
              {pendingReviews.map((order) => (
                <Card key={order.id} className="hover:shadow-soft transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">Order #{order.id}</h3>
                        <p className="text-sm text-muted-foreground">
                          Delivered on {order.date} • From {order.supplier.name}
                        </p>
                      </div>
                      <Badge variant="outline">Awaiting Review</Badge>
                    </div>

                    <div className="space-y-3 mb-4">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span>{item.name} x {item.quantity}</span>
                          <span className="font-medium">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="warm" onClick={() => setSelectedOrder(order)}>
                          <Star className="h-4 w-4 mr-2" />
                          Write Review
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Rate Your Experience</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmitReview} className="space-y-6">
                          <div>
                            <Label className="text-base">Order #{selectedOrder.id}</Label>
                            <p className="text-sm text-muted-foreground">
                              From {selectedOrder.supplier.name} • {selectedOrder.date}
                            </p>
                          </div>

                          <div>
                            <Label className="text-base mb-3 block">Overall Rating</Label>
                            <div className="flex space-x-1">
                              {renderStars(rating, true, "w-8 h-8")}
                            </div>
                            {rating > 0 && (
                              <p className="text-sm text-muted-foreground mt-2">
                                {rating === 1 && "Poor"}
                                {rating === 2 && "Fair"}
                                {rating === 3 && "Good"}
                                {rating === 4 && "Very Good"}
                                {rating === 5 && "Excellent"}
                              </p>
                            )}
                          </div>

                          <div>
                            <Label htmlFor="review-text">Review (Optional)</Label>
                            <Textarea
                              id="review-text"
                              value={reviewText}
                              onChange={(e) => setReviewText(e.target.value)}
                              placeholder="Share your experience with this supplier..."
                              className="mt-2"
                            />
                          </div>

                          <Button type="submit" className="w-full" variant="warm">
                            Submit Review
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2">All caught up!</h3>
              <p className="text-muted-foreground mb-4">
                You don't have any pending reviews at the moment.
              </p>
              <Button variant="warm">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Shop More
              </Button>
            </div>
          )}
        </TabsContent>

        {/* My Reviews */}
        <TabsContent value="my-reviews" className="space-y-6">
          <div className="space-y-4">
            {mockReviews.map((review) => (
              <Card key={review.id} className="hover:shadow-soft transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{review.productName}</h3>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-3">{review.comment}</p>
                  
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Verified Purchase</Badge>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <ThumbsUp className="h-4 w-4" />
                      <span>5 found this helpful</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Supplier Ratings */}
        <TabsContent value="suppliers" className="space-y-6">
          <div className="grid gap-6">
            {supplierStats.map((supplier) => (
              <Card key={supplier.id} className="hover:shadow-soft transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-gradient-warm rounded-lg flex items-center justify-center text-2xl">
                        {supplier.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{supplier.name}</h3>
                        <p className="text-sm text-muted-foreground">{supplier.address}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-1">
                            {renderStars(supplier.avgRating)}
                            <span className="font-medium ml-2">{supplier.avgRating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            ({supplier.reviewCount} reviews)
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{supplier.totalOrders}</p>
                      <p className="text-xs text-muted-foreground">Total Orders</p>
                    </div>
                  </div>

                  {/* Recent Reviews */}
                  {supplier.reviews.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-3">Recent Reviews</h4>
                      <div className="space-y-3">
                        {supplier.reviews.slice(0, 2).map((review) => (
                          <div key={review.id} className="bg-muted/30 p-3 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium text-sm">{review.vendorName}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                {renderStars(review.rating, false, "w-3 h-3")}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RateReview;