'use client'
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import HeadingTage from '../ui/HeadingTage';
export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Mother of two",
    content: "Care.xyz has been a lifesaver for our family. The babysitters are incredibly professional and our kids absolutely love them. The booking process is seamless.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Son & caretaker",
    content: "Finding quality elderly care for my mother was stressful until we found Care.xyz. The caregivers treat her with such dignity and warmth. Highly recommended.",
    rating: 5,
  },
  {
    id: 3,
    name: "Dr. Amina Rahman",
    role: "Healthcare professional",
    content: "As a doctor, I trust Care.xyz for medical home support. Their nurses are well-trained and communicate effectively. The real-time status tracking gives peace of mind.",
    rating: 5,
  },
];
const TestimonialsSection = () => (
  <section className="py-20 px-20 md:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        
        <HeadingTage firstText={'What'} seacandText={'Families Say'}/>
        <p className="text-muted-foreground leading-relaxed">
          Real stories from real families who trust Care.xyz with their loved ones.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="bg-card rounded-2xl p-8 shadow-md bg-gray-50 relative"
          >
            <Quote className="w-8 h-8 text-primary/15 absolute top-6 right-6" />
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.content}"</p>
            <div>
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
