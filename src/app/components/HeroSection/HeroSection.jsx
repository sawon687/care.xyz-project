'use client'
import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, Star} from "lucide-react";
import Link from "next/link";
import Button from '../ui/Button';

const stats = [
  { icon: Shield, label: "Verified Caregivers", value: "500+" },
  { icon: Clock, label: "Hours of Care", value: "50K+" },
  { icon: Star, label: "Client Rating", value: "4.9" },
];

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0 -z-10">
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-3xl" />
    </div>

    <div className="container py-12 md:py-20">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-medium mb-6">
            <Shield className="w-3.5 h-3.5" />
            Trusted by 10,000+ Families
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-foreground mb-6">
            Care that feels like{" "}
            <span className="heading-text-transprent">family</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
            Connect with verified, compassionate caregivers for baby sitting, elderly support, and professional medical care — all from the comfort of home.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            
            <Link href="/services">
              <Button size="lg" btnName={'btn-primary'} className="  flex gap-2 items-center rounded-xl border-0 shadow-soft hover:opacity-90 transition-opacity gap-2 text-base px-8">
                Explore Services
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button btnName={'bg-outline'} size='lg' 
            className="gap-2 rounded-xl text-base border-border  hover:bg-accent">
              How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent mx-auto mb-2">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xl font-heading font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-soft">
            <img
              src='https://i.ibb.co.com/rKcR6Zj4/hero-care.jpg'
              alt="Professional caregiver with elderly patient"
              width={1280}
              height={720}
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-trust-navy/20 to-transparent" />
          </div>

          {/* Floating card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-4 glass rounded-xl p-4 bg-gray-50 shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary  flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">4.9 / 5 Rating</p>
                <p className="text-xs text-muted-foreground">From 2,400+ reviews</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
