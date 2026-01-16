
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type AuthContextType = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  saveApiKey: (serviceName: string, keyValue: string) => Promise<void>;
  getApiKey: (serviceName: string) => Promise<string | null>;
  resendConfirmationEmail: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, currentSession) => {
        setSession(currentSession);
        setUser(currentSession?.user ?? null);
        
        if (event === 'SIGNED_IN') {
          toast.success("Successfully signed in!");
        } else if (event === 'SIGNED_OUT') {
          toast.success("Successfully signed out!");
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        // Check specifically for email confirmation issues
        if (error.message.includes("Email not confirmed")) {
          throw new Error("Email not confirmed. Please check your inbox for the confirmation link or request a new one.");
        }
        throw error;
      }
    } catch (error: any) {
      toast.error(`Error signing in: ${error.message}`);
      throw error;
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;
      toast.success("Sign up successful! Please check your email for verification.");
    } catch (error: any) {
      toast.error(`Error signing up: ${error.message}`);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error: any) {
      toast.error(`Error signing out: ${error.message}`);
      throw error;
    }
  };

  // Function to resend confirmation email
  const resendConfirmationEmail = async (email: string) => {
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
      });
      
      if (error) throw error;
      toast.success("Confirmation email sent! Please check your inbox.");
    } catch (error: any) {
      toast.error(`Error sending confirmation email: ${error.message}`);
      throw error;
    }
  };

  // API Key management functions
  const saveApiKey = async (serviceName: string, keyValue: string) => {
    try {
      if (!user) throw new Error("You must be logged in to save API keys");
      
      // First check if an API key for this service already exists
      const { data: existingKeys } = await supabase
        .from('api_keys')
        .select('*')
        .eq('service_name', serviceName)
        .eq('user_id', user.id);
      
      if (existingKeys && existingKeys.length > 0) {
        // Update the existing key
        const { error } = await supabase
          .from('api_keys')
          .update({ key_value: keyValue })
          .eq('id', existingKeys[0].id);
        
        if (error) throw error;
        toast.success(`Updated ${serviceName} API key`);
      } else {
        // Insert a new key
        const { error } = await supabase
          .from('api_keys')
          .insert({ service_name: serviceName, key_value: keyValue, user_id: user.id });
        
        if (error) throw error;
        toast.success(`Saved ${serviceName} API key`);
      }
    } catch (error: any) {
      toast.error(`Error saving API key: ${error.message}`);
      throw error;
    }
  };

  const getApiKey = async (serviceName: string): Promise<string | null> => {
    try {
      if (!user) throw new Error("You must be logged in to access API keys");
      
      const { data, error } = await supabase
        .from('api_keys')
        .select('key_value')
        .eq('service_name', serviceName)
        .eq('user_id', user.id)
        .maybeSingle();
      
      if (error) throw error;
      
      return data ? data.key_value : null;
    } catch (error: any) {
      toast.error(`Error retrieving API key: ${error.message}`);
      return null;
    }
  };

  return (
    <AuthContext.Provider value={{
      session,
      user,
      loading,
      signIn,
      signUp,
      signOut,
      saveApiKey,
      getApiKey,
      resendConfirmationEmail
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
