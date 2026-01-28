import React from 'react';
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'danger' | 'dark';
  className?: string;
}
export function Badge({
  children,
  variant = 'primary',
  className = ''
}: BadgeProps) {
  const variants = {
    primary: 'bg-primary text-white',
    accent: 'bg-accent text-dark',
    danger: 'bg-danger text-white',
    dark: 'bg-dark text-white'
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>

      {children}
    </span>);

}