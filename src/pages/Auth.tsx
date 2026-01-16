
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, ArrowRight, Sparkles, RefreshCw } from "lucide-react";
import Footer from "@/components/Footer";

const Auth = () => {
  const navigate = useNavigate();
  const { signIn, signUp, user, loading, resendConfirmationEmail } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // If already authenticated, redirect to dashboard
  if (user && !loading) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Reset confirmation state when email changes
    if (name === 'email') {
      setNeedsConfirmation(false);
    }
  };

  const handleResendConfirmation = async () => {
    if (!formData.email) {
      return;
    }
    
    setIsResending(true);
    
    try {
      await resendConfirmationEmail(formData.email);
    } catch (error) {
      // Error is handled in AuthContext
    } finally {
      setIsResending(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      return;
    }
    
    setIsLoggingIn(true);
    
    try {
      await signIn(formData.email, formData.password);
      navigate("/dashboard");
    } catch (error: any) {
      // Check specifically for email confirmation issues
      if (error.message.includes("Email not confirmed")) {
        setNeedsConfirmation(true);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      return;
    }
    
    setIsSigningUp(true);
    
    try {
      await signUp(formData.email, formData.password);
      // We don't navigate here as the user needs to verify their email
    } catch (error) {
      // Error is handled in the auth context
    } finally {
      setIsSigningUp(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-background to-accent/30 p-4 relative overflow-hidden">
      {/* Abstract shapes for visual interest */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-gradient-to-r from-primary/10 to-blue-400/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-gradient-to-r from-blue-400/10 to-primary/10 blur-3xl" />
      
      <div className="flex items-center gap-2 mb-8 animate-fade-in">
        <Sparkles className="h-6 w-6 text-primary" />
        <h1 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500">
          Summarize It
        </h1>
        <Sparkles className="h-6 w-6 text-primary" />
      </div>
      
      <div className="w-full max-w-md z-10 mb-12">
        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          
          <TabsContent value="signin">
            <Card className="border-border/50 shadow-lg backdrop-blur-sm">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
                <CardDescription>Enter your credentials to access your account</CardDescription>
              </CardHeader>
              
              <form onSubmit={handleSignIn}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">Email</Label>
                    <Input
                      id="signin-email"
                      name="email"
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="h-11"
                      autoComplete="email"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signin-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="signin-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="h-11 pr-10"
                        autoComplete="current-password"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-11 w-11"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  {needsConfirmation && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 flex flex-col gap-2">
                      <p className="text-sm text-yellow-700 font-medium">
                        Your email address hasn't been confirmed yet.
                      </p>
                      <p className="text-sm text-yellow-700">
                        Please check your inbox for a confirmation link or request a new one.
                      </p>
                      <Button 
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-1 w-full border-yellow-300 text-yellow-700 hover:text-yellow-800 hover:bg-yellow-50/80"
                        onClick={handleResendConfirmation}
                        disabled={isResending}
                      >
                        {isResending ? (
                          <div className="flex items-center">
                            <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                            <span>Sending...</span>
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <RefreshCw className="mr-2 h-4 w-4" />
                            <span>Resend confirmation email</span>
                          </div>
                        )}
                      </Button>
                    </div>
                  )}
                </CardContent>
                
                <CardFooter>
                  <Button 
                    type="submit" 
                    className="w-full h-11 bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-600"
                    disabled={isLoggingIn}
                  >
                    {isLoggingIn ? (
                      <div className="flex items-center">
                        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <span>Sign in</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    )}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          
          <TabsContent value="signup">
            <Card className="border-border/50 shadow-lg backdrop-blur-sm">
              <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold">Create an Account</CardTitle>
                <CardDescription>Enter your details to create a new account</CardDescription>
              </CardHeader>
              
              <form onSubmit={handleSignUp}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      name="email"
                      type="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="h-11"
                      autoComplete="email"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="signup-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="h-11 pr-10"
                        autoComplete="new-password"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-0 top-0 h-11 w-11"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Button 
                    type="submit" 
                    className="w-full h-11 bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-600"
                    disabled={isSigningUp}
                  >
                    {isSigningUp ? (
                      <div className="flex items-center">
                        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                        <span>Creating account...</span>
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <span>Sign up</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    )}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer linkedinUrl="https://www.linkedin.com/in/vedh-vasala/" />
    </div>
  );
};

export default Auth;
