"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, User, Phone, CreditCard, Loader2, Image as ImageIcon } from "lucide-react";
import Button from '../ui/Button';
import { signIn } from "next-auth/react";
import MessageModal from '../ui/MessageModal';

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState('');
  const [isOpen, setOpen] = useState(false);
  const [type,setType]=useState('')

  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nid: "",
      name: "",
      email: "",
      contact: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  const handleRegister = async (data) => {
    try {
      setLoading(true);
      console.log('sawondata',data)
      const photo = data.photo?.[0];
      if (!photo) return setError("Photo is required!");

      const formData = new FormData();
      formData.append("image", photo);

      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMAGE_API_KEY}`,
        { method: "POST", body: formData }
      );

      const imgData = await res.json();
      data.photo = imgData.data?.display_url;
      data.role='user'
      const result = await (await fetch("/api/sing-up", {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })).json();

      if (result.success) {
        setOpen(true);
        setMessage(result.message);
        setType('success')
        signIn("credentials", {
          email: data.email,
          password: data.password,
          redirect: true,
          callbackUrl: '/',
        });
      } else {
        setMessage(result.message);
        setOpen(true);
         setType('Error')
      }
    } catch (error) {
      console.log("🔥 ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = "w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-all focus:ring-2 focus:ring-cyan-400 focus:bg-white focus:border-transparent placeholder:text-gray-400 text-sm";
  const labelStyle = "text-xs font-semibold text-gray-700 ml-1";

  return (
    <div className="min-h-screen mt-15   bg-[#F8FAFC] flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl bg-white rounded-xl border shadow-md border-gray-300 shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100"
      >
        <div className="p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Create <span className="text-cyan-500">Account</span>
            </h1>
            <p className="text-gray-500 mt-2 text-sm">Join Care.xyz and start your journey</p>
          </div>

          <form onSubmit={handleSubmit(handleRegister)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Photo Upload Section - Full Width in Grid or Sidebar */}
              <div className="md:col-span-2 flex flex-col items-center pb-4 border-b border-gray-50">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden transition-all group-hover:border-cyan-400">
                    {preview ? (
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-8 h-8 text-gray-400 group-hover:text-cyan-400" />
                    )}
                  </div>
                  <input
                    type="file"
                    {...register("photo", { required: "Photo is required" })}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) setPreview(URL.createObjectURL(file));
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-2 uppercase font-bold tracking-wider">Upload Profile Picture</p>
                {errors.photo && <p className="text-[10px] text-red-500 mt-1">{errors.photo.message}</p>}
              </div>

              {/* Full Name */}
              <div className="space-y-1.5">
                <label className={labelStyle}>Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input {...register("name", { required: "Name is required" })} placeholder="John Doe" className={inputStyle} />
                </div>
                {errors.name && <p className="text-[10px] text-red-500">{errors.name.message}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className={labelStyle}>Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input {...register("email", { required: "Email is required" })} type="email" placeholder="john@example.com" className={inputStyle} />
                </div>
                {errors.email && <p className="text-[10px] text-red-500">{errors.email.message}</p>}
              </div>

              {/* NID */}
              <div className="space-y-1.5">
                <label className={labelStyle}>NID Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input {...register("nid", { required: "NID is required" })} placeholder="123 456 7890" className={inputStyle} />
                </div>
                {errors.nid && <p className="text-[10px] text-red-500">{errors.nid.message}</p>}
              </div>

              {/* Contact */}
              <div className="space-y-1.5">
                <label className={labelStyle}>Contact Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input {...register("contact", { required: "Contact is required" })} type="tel" placeholder="+880 1XXX" className={inputStyle} />
                </div>
                {errors.contact && <p className="text-[10px] text-red-500">{errors.contact.message}</p>}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className={labelStyle}>Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register("password", { required: "Password is required", minLength: 6 })}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={inputStyle}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-500 transition-colors">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-[10px] text-red-500">{errors.password.message}</p>}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className={labelStyle}>Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    {...register("confirmPassword", { 
                      required: "Required", 
                      validate: (v) => v === password || "Match failed" 
                    })}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={inputStyle}
                  />
                </div>
                {errors.confirmPassword && <p className="text-[10px] text-red-500">{errors.confirmPassword.message}</p>}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary hover:bg-cyan-600 text-white rounded-xl font-bold shadow-lg shadow-cyan-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Register Now"}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{" "}
              <Link href="/login" className="text-cyan-600 font-bold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
      <MessageModal isOpen={isOpen} type={type} onClose={()=>setOpen(false)} message={message}></MessageModal>
    </div>
  );
};

export default RegisterForm;