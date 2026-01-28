import React, { Children } from 'react';
import { ShieldCheck, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};
export function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <motion.div
        className="bg-dark text-white py-20"
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          duration: 0.6
        }}>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{
              opacity: 0,
              y: -30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2,
              duration: 0.7
            }}>

            Quality You Can Trust, Service You Remember.
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{
              opacity: 0,
              y: -20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.4,
              duration: 0.7
            }}>

            Serving the Pannala community with premium furniture and electronics
            for generations.
          </motion.p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            margin: '-100px'
          }}>

          <motion.div variants={itemVariants}>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="prose prose-lg text-gray-600">
              <motion.p
                className="mb-4"
                initial={{
                  opacity: 0,
                  x: -20
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: 0.2
                }}>

                Welcome to Mallika Furniture Store. Located on Negombo Road,
                Pannala, we have served thousands of satisfied customers in our
                community. We started with a simple mission: to provide
                high-quality furniture that lasts a lifetime.
              </motion.p>
              <motion.p
                initial={{
                  opacity: 0,
                  x: -20
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  delay: 0.3
                }}>

                Today, we have expanded to become a complete home solutions
                provider. Whether you need a custom-made Teak sofa or the latest
                Smart TV, you can find it at Mallika Furniture Store. We combine
                traditional craftsmanship with modern technology.
              </motion.p>
            </div>
          </motion.div>
          <motion.div
            className="relative h-96 rounded-lg overflow-hidden shadow-xl"
            variants={itemVariants}
            whileHover={{
              scale: 1.02
            }}
            transition={{
              duration: 0.3
            }}>

            <img
              src="https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&q=80&w=1000"
              alt="Furniture workshop"
              className="absolute inset-0 w-full h-full object-cover" />

          </motion.div>
        </motion.div>

        {/* The Mallika Promise */}
        <motion.div
          className="bg-gray-50 rounded-2xl p-8 md:p-12 mb-20"
          initial={{
            opacity: 0,
            y: 40
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.7
          }}>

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
              delay: 0.2
            }}>

            <h2 className="text-3xl font-bold text-gray-900">
              The Mallika Promise
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true
            }}>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-sm flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}
              transition={{
                duration: 0.3
              }}>

              <motion.div
                className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6"
                whileHover={{
                  rotate: 360,
                  scale: 1.1
                }}
                transition={{
                  duration: 0.6
                }}>

                <Award className="h-8 w-8" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Best Price Guarantee
              </h3>
              <p className="text-gray-600">
                Competitive market rates for both furniture and branded
                electronics. We work directly with manufacturers to bring you
                the best value.
              </p>
            </motion.div>

            <motion.div
              className="bg-white p-8 rounded-lg shadow-sm flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}
              transition={{
                duration: 0.3
              }}>

              <motion.div
                className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6"
                whileHover={{
                  rotate: 360,
                  scale: 1.1
                }}
                transition={{
                  duration: 0.6
                }}>

                <ShieldCheck className="h-8 w-8" />
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Warranty Assurance
              </h3>
              <p className="text-gray-600">
                We stand by our products with comprehensive warranties. Shop
                with confidence knowing your investment is protected.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.7
          }}>

          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Come see the quality for yourself.
          </h2>
          <motion.div
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}>

            <Link to="/contact">
              <Button size="lg" variant="primary">
                Visit Our Showroom
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>);

}