import React, { Children } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  MapPin,
  CreditCard,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Flame,
  Star,
  Clock } from
'lucide-react';
import { Button } from '../components/ui/Button';
import { CategoryCard } from '../components/products/CategoryCard';
import { ProductCard } from '../components/products/ProductCard';
import { useAdmin } from '../context/AdminContext'; // ✅ IMPORTED

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export function HomePage() {
  // ✅ FIX 1: Get 'featuredDealId' from Admin Context
  const { products, settings, featuredDealId } = useAdmin();

  // ✅ FIX 2: Find the product based on the ID saved in Admin Panel
  const featuredDeal = products.find((p) => p.id === featuredDealId) || products[0];

  // Logic: Filter products marked as 'New' in Admin Panel
  const newArrivals = products.filter(p => p.isNew || p.isNewArrival).slice(0, 6);
  const displayNewArrivals = newArrivals.length > 0 ? newArrivals : products.slice(-6);

  // Logic: Filter products marked as 'Hot' in Admin Panel
  const hotSellingItems = products.filter(p => p.isHot).slice(0, 6);
  const displayHotItems = hotSellingItems.length > 0 ? hotSellingItems : products.slice(0, 6);

  if (!featuredDeal) return null; // Prevent crash if loading

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-dark text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=1600"
            alt="Showroom background"
            className="w-full h-full object-cover" />

        </div>

        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }} />

        <motion.div
          className="absolute bottom-20 left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut'
          }} />


        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8
            }}
            className="max-w-2xl">

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                delay: 0.2,
                duration: 0.5
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent mb-6">

              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">
                Trusted in Pannala for Generations
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.3,
                duration: 0.6
              }}>
              
              {/* ✅ CONNECTED TO ADMIN PANEL SETTINGS */}
              {settings?.heroTitle || "Make Your Home Complete with"}{' '}
              <motion.span
                className="text-accent"
                animate={{
                  textShadow: [
                  '0 0 20px rgba(255, 215, 0, 0.5)',
                  '0 0 30px rgba(255, 215, 0, 0.8)',
                  '0 0 20px rgba(255, 215, 0, 0.5)']

                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}>

                Mallika Furniture
              </motion.span>
              .
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                delay: 0.5,
                duration: 0.6
              }}>

              {/* ✅ CONNECTED TO ADMIN PANEL SETTINGS */}
              {settings?.heroSubtitle || "Premium Teak Furniture & Latest Electronics under one roof. Trusted in Pannala for generations."}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.7,
                duration: 0.6
              }}>

              <Link to="/shop?category=Furniture">
                <motion.div
                  whileHover={{
                    scale: 1.05
                  }}
                  whileTap={{
                    scale: 0.95
                  }}>

                  <Button size="lg" variant="primary">
                    Shop Furniture
                  </Button>
                </motion.div>
              </Link>
              <Link to="/shop?category=Electronics">
                <motion.div
                  whileHover={{
                    scale: 1.05
                  }}
                  whileTap={{
                    scale: 0.95
                  }}>

                  <Button size="lg" variant="accent">
                    Shop Electronics
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hot Selling Items */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
              <Flame className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Hot Selling Items
              </h2>
              <p className="text-gray-600">Most popular products this month</p>
            </div>
          </div>
          <Link to="/shop">
            <Button
              variant="outline"
              className="hidden sm:flex items-center gap-2">

              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}>

          {displayHotItems.map((product, index) =>
          <motion.div key={product.id} variants={itemVariants}>
              <div className="relative">
                {/* Hot Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <motion.div
                  className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-lg"
                  animate={{
                    boxShadow: [
                    '0 0 0 0 rgba(249, 115, 22, 0.4)',
                    '0 0 0 10px rgba(249, 115, 22, 0)']

                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity
                  }}>

                    <TrendingUp className="h-3 w-3" />
                    HOT
                  </motion.div>
                </div>
                {/* Popular Badge */}
                {index < 3 &&
              <div className="absolute top-4 right-4 z-10">
                    <div className="px-3 py-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded-full flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current" />
                      Popular
                    </div>
                  </div>
              }
                <ProductCard product={product} />
              </div>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          className="mt-8 text-center sm:hidden"
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}>

          <Link to="/shop">
            <Button variant="outline" className="w-full sm:w-auto">
              View All Hot Items
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">New Arrivals</h2>
              <p className="text-gray-600">Fresh stock just added</p>
            </div>
          </div>
          <Link to="/shop">
            <Button
              variant="outline"
              className="hidden sm:flex items-center gap-2">

              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}>

          {displayNewArrivals.map((product) =>
          <motion.div key={product.id} variants={itemVariants}>
              <div className="relative">
                {/* New Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <motion.div
                  className="px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold rounded-full flex items-center gap-1 shadow-lg"
                  initial={{
                    scale: 0
                  }}
                  whileInView={{
                    scale: 1
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30
                  }}>

                    <Sparkles className="h-3 w-3" />
                    NEW
                  </motion.div>
                </div>
                <ProductCard product={product} />
              </div>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          className="mt-8 text-center sm:hidden"
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}>

          <Link to="/shop">
            <Button variant="outline" className="w-full sm:w-auto">
              View All New Arrivals
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our wide range of quality products designed to elevate your
            living space.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true
          }}>

          <motion.div variants={itemVariants}>
            <CategoryCard
              title="Living Room"
              description="Luxury Teak & Fabric Sofa Sets"
              image="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600"
              href="/shop?subcategory=Living Room" />

          </motion.div>
          <motion.div variants={itemVariants}>
            <CategoryCard
              title="Bedroom"
              description="Durable Beds, Wardrobes & Mattresses"
              image="https://images.unsplash.com/photo-1505693416388-b0346efee539?auto=format&fit=crop&q=80&w=600"
              href="/shop?subcategory=Bedroom" />

          </motion.div>
          <motion.div variants={itemVariants}>
            <CategoryCard
              title="Kitchen & Dining"
              description="Dining Sets & Pantry Cupboards"
              image="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=600"
              href="/shop?subcategory=Dining" />

          </motion.div>
          <motion.div variants={itemVariants}>
            <CategoryCard
              title="Home Appliances"
              description="Televisions, Fridges & Washing Machines"
              image="https://images.unsplash.com/photo-1571175443880-49e1d58b794a?auto=format&fit=crop&q=80&w=600"
              href="/shop?category=Electronics" />

          </motion.div>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}>

            <h2 className="text-3xl font-bold text-gray-900">
              Why Choose Mallika Furniture?
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-sm text-center"
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}>

              <motion.div
                className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6"
                whileHover={{
                  rotate: 360,
                  scale: 1.1
                }}
                transition={{
                  duration: 0.6
                }}>

                <ShieldCheck className="h-6 w-6" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Genuine Quality
              </h3>
              <p className="text-gray-600">
                100% Treated Timber and Authorized Dealer for Innovex, Damro,
                and Singer electronics.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-sm text-center"
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}>

              <motion.div
                className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6"
                whileHover={{
                  rotate: 360,
                  scale: 1.1
                }}
                transition={{
                  duration: 0.6
                }}>

                <MapPin className="h-6 w-6" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Local Support
              </h3>
              <p className="text-gray-600">
                Based in Pannala with reliable after-sales service. We don't
                disappear after the sale.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-sm text-center"
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}>

              <motion.div
                className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6"
                whileHover={{
                  rotate: 360,
                  scale: 1.1
                }}
                transition={{
                  duration: 0.6
                }}>

                <CreditCard className="h-6 w-6" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Easy Payments
              </h3>
              <p className="text-gray-600">
                Credit Card Installments & Koko/Mintpay available for your
                convenience.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Deal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="bg-dark rounded-2xl overflow-hidden shadow-xl"
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            <motion.div
              className="p-8 lg:p-12 flex flex-col justify-center"
              initial={{
                opacity: 0,
                x: -30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.2,
                duration: 0.6
              }}>

              <motion.span
                className="inline-block px-4 py-1 rounded-full bg-danger text-white text-sm font-bold mb-6 w-fit"
                animate={{
                  boxShadow: [
                  '0 0 0 0 rgba(211, 47, 47, 0.4)',
                  '0 0 0 10px rgba(211, 47, 47, 0)']

                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity
                }}>

                This Week's Special
              </motion.span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {featuredDeal.name}
              </h2>
              <p className="text-gray-300 mb-8 text-lg">
                {featuredDeal.description}
              </p>
              <div className="flex items-baseline gap-4 mb-8">
                <motion.span
                  className="text-3xl font-bold text-accent"
                  whileHover={{
                    scale: 1.05
                  }}>
                  {/* ✅ FIX: Dynamic Price */}
                  LKR {featuredDeal.price.toLocaleString()}
                </motion.span>
                <span className="text-xl text-gray-500 line-through">
                   {/* ✅ FIX: Dynamic Fake Original Price (Price + 20%) */}
                  LKR {(featuredDeal.price * 1.2).toLocaleString()}
                </span>
              </div>
              <p className="text-danger font-medium mb-8">
                Limited Stock Available
              </p>
              <motion.div
                whileHover={{
                  scale: 1.05
                }}
                whileTap={{
                  scale: 0.95
                }}>

                <Button
                  variant="accent"
                  size="lg"
                  className="w-fit"
                  onClick={() =>
                  window.open(
                    'https://wa.me/94771234567?text=I am interested in the Special Deal: ' +
                    featuredDeal.name,
                    '_blank'
                  )
                  }>

                  Order on WhatsApp
                </Button>
              </motion.div>
            </motion.div>
            <motion.div
              className="relative h-64 lg:h-auto bg-white"
              initial={{
                opacity: 0,
                x: 30
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: 0.3,
                duration: 0.6
              }}>

              <img
                src={featuredDeal.image}
                alt={featuredDeal.name}
                className="absolute inset-0 w-full h-full object-cover" />

            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>);

}