'use client'
import { motion } from "framer-motion";
import { ArrowRight} from "lucide-react";
import Link from 'next/link';
import Button from '../ui/Button';
import HeadingTage from '../ui/HeadingTage';

const ServicesPreview = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        
        <HeadingTage firstText={'Our'} seacandText={'Services'} />
        <p className="text-muted-foreground leading-relaxed">
          Professional care solutions tailored to every stage of life — from your youngest to your wisest.
        </p>
      </motion.div>

     <div className="grid md:grid-cols-3 gap-8 mb-12">
        {/* {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))} */}
      </div>

      <div className="flex justify-center">
        <Link href="/services">
          <Button btnName="bg-outline" size="lg" className="gap-2 flex items-center rounded-xl   hover:bg-accent">
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  </section>
);

export default ServicesPreview;