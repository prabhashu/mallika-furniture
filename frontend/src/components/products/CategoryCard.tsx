import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
}
export function CategoryCard({
  title,
  description,
  image,
  href
}: CategoryCardProps) {
  return (
    <Link to={href} className="block group">
      <motion.div
        whileHover={{
          y: -4
        }}
        className="relative overflow-hidden rounded-lg aspect-[4/3] bg-gray-100">

        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-sm text-gray-200 mb-3">{description}</p>
          <span className="inline-flex items-center text-sm font-medium text-accent group-hover:text-white transition-colors">
            Shop Now <ArrowRight className="ml-1 h-4 w-4" />
          </span>
        </div>
      </motion.div>
    </Link>);

}