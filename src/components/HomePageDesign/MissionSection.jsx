'use client'
import { motion } from "framer-motion";
import { Heart, Users, ShieldCheck } from "lucide-react";
import HeadingTage from '../ui/HeadingTage';


const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description: "Every caregiver is chosen for their empathy and dedication to making a real difference in people's lives.",
  },
  {
    icon: ShieldCheck,
    title: "Verified & Trusted",
    description: "Rigorous background checks, certifications, and continuous training ensure your family's safety.",
  },
  {
    icon: Users,
    title: "Family-Centered",
    description: "We match caregivers to your unique needs, building relationships that feel like an extension of your family.",
  },
];

const MissionSection = () => (
  <section className=" py-20 md:py-28 bg-gray-100">
    <div className="px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
    
        <HeadingTage firstText={'Our'} seacandText={'Mission'}/>
        <p className="text-muted-foreground leading-relaxed">
          We believe every family deserves access to professional, compassionate care. Care.xyz bridges the gap between trust and convenience.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-card rounded-2xl p-8 shadow-md hover:shadow-cyan-100 text-center hover:shadow-card-hover transition-shadow"
          >
            <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-5">
              <v.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MissionSection;