"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
// Components


import Button from '../ui/Button';
import { GrGoogle } from 'react-icons/gr';
// import { useToast } from "@/hooks/use-toast";
// import { supabase } from "@/integrations/supabase/client";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  // const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onLogin = async (data) => {
    // setLoading(true);
    // try {
    //   const { error } = await supabase.auth.signInWithPassword({
    //     email: data.email,
    //     password: data.password,
    //   });

    //   if (error) {
    //     toast({
    //       title: "Login failed",
    //       description: error.message,
    //       variant: "destructive",
    //     });
    //   } else {
    //     toast({ title: "Welcome back!" });
    //     const from = searchParams.get("from") || "/";
    //     router.push(from);
    //   }
    // } finally {
    //   setLoading(false);
    // }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <div className="min-h-screen">

      <section className="pt-28 pb-20 md:pt-36 md:pb-28">
        <div className=" max-w-md mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-card p-8 border border-gray-200"
          >
            <h1 className="text-2xl font-heading font-bold text-foreground text-center mb-2">
              Welcome Back
            </h1>
            <p className="text-muted-foreground text-center mb-8 text-sm">
              Sign in to your Care.xyz account
            </p>

            <Button
              variant="outline"
              type="button"
              className="w-full flex items-center justify-center border border-gray-300 mb-6 gap-2"
              onClick={handleGoogleLogin}
              disabled={loading}
            >
            <FcGoogle></FcGoogle>
              <span>Continue with Google</span>
            </Button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or</span>
              </div>
            </div>

            <form onSubmit={handleSubmit(onLogin)} className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
                  <input
                    {...register("email", { required: "Email is required" })}
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-4 py-2 bg-transparent border border-gray-300 rounded-xl outline-none transition-all focus:ring-2 focus:ring-cyan-400 focus:bg-cyan-400/10 placeholder:text-muted-foreground"
                  />
                </div>
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message }</p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
                  <input
                    {...register("password", { required: "Password is required" })}
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2 bg-transparent border border-gray-300 rounded-xl outline-none transition-all focus:ring-2 focus:ring-cyan-400 focus:bg-cyan-400/10 placeholder:text-muted-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground z-10"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                )}
              </div>

              <Button
                // type="submit"
                btnName={'btn-primary'}
                className="w-full  rounded-xl border-0"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Don't have an account?{" "}
              <Link href="/register" className=" heading-text-transprent hover:underline font-medium">
                Register
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
     
    </div>
  );
};

export default Login;