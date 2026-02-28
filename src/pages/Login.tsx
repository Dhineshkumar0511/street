import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Store, 
  Phone, 
  Mail, 
  MapPin, 
  Upload,
  Eye,
  EyeOff,
  CheckCircle,
  Shield
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<"vendor" | "supplier">("vendor");
  const [isLogin, setIsLogin] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      toast({
        title: "Login Successful",
        description: "Welcome back to StreetServe!",
      });
    } else {
      if (!otpSent) {
        setOtpSent(true);
        toast({
          title: "OTP Sent",
          description: "Please check your phone for the verification code.",
        });
      } else {
        toast({
          title: "Account Created",
          description: "Your account has been created successfully!",
        });
      }
    }
  };

  const handleGoogleLogin = () => {
    toast({
      title: "Google Login",
      description: "Redirecting to Google authentication...",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-yellow-50 p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4">
            <div className="h-12 w-12 bg-gradient-warm rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-3xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              StreetServe
            </span>
          </Link>
          <h1 className="text-2xl font-bold mb-2">
            {isLogin ? "Welcome Back!" : "Join StreetServe"}
          </h1>
          <p className="text-muted-foreground">
            {isLogin 
              ? "Sign in to your account to continue" 
              : "Create your account and start connecting with suppliers"}
          </p>
        </div>

        <Card className="shadow-glow">
          <CardHeader>
            <div className="flex items-center justify-center space-x-1 mb-4">
              <Button
                variant={isLogin ? "warm" : "outline"}
                onClick={() => {
                  setIsLogin(true);
                  setOtpSent(false);
                }}
                className="flex-1"
              >
                Sign In
              </Button>
              <Button
                variant={!isLogin ? "warm" : "outline"}
                onClick={() => {
                  setIsLogin(false);
                  setOtpSent(false);
                }}
                className="flex-1"
              >
                Sign Up
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            {isLogin ? (
              // Login Form
              <form onSubmit={handleSubmit} className="space-y-6">
                <Tabs value={userType} onValueChange={(value) => setUserType(value as "vendor" | "supplier")}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="vendor" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Vendor</span>
                    </TabsTrigger>
                    <TabsTrigger value="supplier" className="flex items-center space-x-2">
                      <Store className="h-4 w-4" />
                      <span>Supplier</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="vendor" className="space-y-4 mt-6">
                    <div>
                      <Label htmlFor="vendor-phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="vendor-phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="supplier" className="space-y-4 mt-6">
                    <div>
                      <Label htmlFor="supplier-email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="supplier-email"
                          type="email"
                          placeholder="supplier@example.com"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remember" />
                    <Label htmlFor="remember" className="text-sm">Remember me</Label>
                  </div>
                  <Button variant="link" className="px-0 text-primary">
                    Forgot password?
                  </Button>
                </div>

                <Button type="submit" className="w-full" variant="warm" size="lg">
                  Sign In
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={handleGoogleLogin}
                >
                  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Continue with Google
                </Button>
              </form>
            ) : (
              // Registration Form
              <form onSubmit={handleSubmit} className="space-y-6">
                <Tabs value={userType} onValueChange={(value) => setUserType(value as "vendor" | "supplier")}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="vendor" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Vendor</span>
                    </TabsTrigger>
                    <TabsTrigger value="supplier" className="flex items-center space-x-2">
                      <Store className="h-4 w-4" />
                      <span>Supplier</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="vendor" className="space-y-4 mt-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="vendor-first-name">First Name</Label>
                        <Input
                          id="vendor-first-name"
                          placeholder="Rajesh"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="vendor-last-name">Last Name</Label>
                        <Input
                          id="vendor-last-name"
                          placeholder="Kumar"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="vendor-business">Business Name</Label>
                      <Input
                        id="vendor-business"
                        placeholder="Rajesh Dosa Corner"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="vendor-phone-signup">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="vendor-phone-signup"
                          type="tel"
                          placeholder="+91 98765 43210"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    {otpSent && (
                      <div>
                        <Label htmlFor="otp">Enter OTP</Label>
                        <Input
                          id="otp"
                          placeholder="123456"
                          maxLength={6}
                          required
                        />
                      </div>
                    )}

                    <div>
                      <Label htmlFor="vendor-location">Business Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="vendor-location"
                          placeholder="Andheri, Mumbai"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="supplier" className="space-y-4 mt-6">
                    <div>
                      <Label htmlFor="supplier-business-name">Business Name</Label>
                      <Input
                        id="supplier-business-name"
                        placeholder="Ram Vegetables"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="supplier-owner">Owner Name</Label>
                        <Input
                          id="supplier-owner"
                          placeholder="Ram Sharma"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="supplier-phone-signup">Phone Number</Label>
                        <Input
                          id="supplier-phone-signup"
                          type="tel"
                          placeholder="+91 98765 43210"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="supplier-email-signup">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="supplier-email-signup"
                          type="email"
                          placeholder="ram@vegetables.com"
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="supplier-category">Business Category</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your specialization" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="vegetables">Vegetables & Fruits</SelectItem>
                          <SelectItem value="grains">Grains & Pulses</SelectItem>
                          <SelectItem value="meat">Meat & Seafood</SelectItem>
                          <SelectItem value="spices">Spices & Oil</SelectItem>
                          <SelectItem value="dairy">Dairy Products</SelectItem>
                          <SelectItem value="general">General Groceries</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="supplier-address">Business Address</Label>
                      <Textarea
                        id="supplier-address"
                        placeholder="Shop 123, Market Street, Andheri, Mumbai"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="supplier-license">Business License Number</Label>
                      <Input
                        id="supplier-license"
                        placeholder="BL123456789"
                        required
                      />
                    </div>

                    <div>
                      <Label>Business Documents</Label>
                      <div className="grid grid-cols-2 gap-4 mt-2">
                        <Button variant="outline" type="button" className="h-20 flex-col">
                          <Upload className="h-6 w-6 mb-2" />
                          <span className="text-xs">License Copy</span>
                        </Button>
                        <Button variant="outline" type="button" className="h-20 flex-col">
                          <Upload className="h-6 w-6 mb-2" />
                          <span className="text-xs">GST Certificate</span>
                        </Button>
                      </div>
                    </div>

                    {otpSent && (
                      <div>
                        <Label htmlFor="supplier-otp">Enter OTP</Label>
                        <Input
                          id="supplier-otp"
                          placeholder="123456"
                          maxLength={6}
                          required
                        />
                      </div>
                    )}
                  </TabsContent>
                </Tabs>

                {!otpSent && (
                  <div>
                    <Label htmlFor="password-signup">Create Password</Label>
                    <div className="relative">
                      <Input
                        id="password-signup"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" required />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the{" "}
                    <Button variant="link" className="px-0 h-auto text-primary">
                      Terms of Service
                    </Button>{" "}
                    and{" "}
                    <Button variant="link" className="px-0 h-auto text-primary">
                      Privacy Policy
                    </Button>
                  </Label>
                </div>

                <Button type="submit" className="w-full" variant="warm" size="lg">
                  {otpSent ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Verify & Create Account
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      Send OTP
                    </>
                  )}
                </Button>

                {userType === "supplier" && !otpSent && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start space-x-2">
                      <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-800">Supplier Verification</p>
                        <p className="text-xs text-blue-700 mt-1">
                          All supplier accounts go through a verification process to ensure quality and trust. 
                          You'll be able to start accepting orders once verified (usually within 24-48 hours).
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            )}
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-sm text-muted-foreground">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <Button
              variant="link"
              className="px-0 text-primary"
              onClick={() => {
                setIsLogin(!isLogin);
                setOtpSent(false);
              }}
            >
              {isLogin ? "Sign up here" : "Sign in here"}
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;