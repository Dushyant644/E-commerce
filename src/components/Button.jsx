import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Button({ 
  children, 
  variant = 'primary', 
  href, 
  onClick, 
  className,
  type = 'button',
  icon: Icon
}) {
  const baseStyles = "relative inline-flex items-center justify-center font-semibold transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-accent-cyan focus:ring-offset-2 focus:ring-offset-luxury-bg";
  
  const variants = {
    primary: "px-8 py-4 bg-gradient-to-r from-accent-cyan to-accent-purple text-black rounded-2xl hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] z-10 overflow-hidden group",
    outline: "px-8 py-4 bg-transparent border border-white/20 text-white rounded-2xl hover:bg-white/5 hover:border-white/40 backdrop-blur-sm group hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]",
    icon: "p-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full hover:bg-accent-cyan hover:text-black hover:border-accent-cyan hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
  };

  const getMotionProps = () => {
    switch (variant) {
      case 'primary':
      case 'outline':
        return {
          whileHover: { scale: 1.05 },
          whileTap: { scale: 0.95 }
        };
      case 'icon':
        return {
          whileHover: { scale: 1.1, rotate: 5 },
          whileTap: { scale: 0.9 }
        };
      default:
        return {};
    }
  };

  const content = (
    <>
      {variant === 'primary' && (
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-accent-purple to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out -z-10"></span>
      )}
      
      <span className="relative flex items-center space-x-2 z-10">
        {Icon && <Icon className={variant === 'icon' ? "w-6 h-6" : "w-5 h-5"} />}
        {variant !== 'icon' && <span>{children}</span>}
      </span>
    </>
  );

  if (href) {
    // If it's an internal link
    if (href.startsWith('/')) {
      return (
        <motion.div {...getMotionProps()} className="inline-block">
          <Link to={href} className={cn(baseStyles, variants[variant], className)}>
            {content}
          </Link>
        </motion.div>
      );
    }
    // External link
    return (
      <motion.div {...getMotionProps()} className="inline-block">
        <a href={href} target="_blank" rel="noopener noreferrer" className={cn(baseStyles, variants[variant], className)}>
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button 
      type={type}
      onClick={onClick}
      {...getMotionProps()}
      className={cn(baseStyles, variants[variant], className)}
    >
      {content}
    </motion.button>
  );
}
