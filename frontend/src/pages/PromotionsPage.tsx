import React, { Children } from 'react';
import { CreditCard, Percent } from 'lucide-react';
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
      staggerChildren: 0.2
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
export function PromotionsPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <motion.div
        className="bg-primary text-white py-16"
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
            className="text-4xl font-bold mb-4"
            initial={{
              opacity: 0,
              y: -20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.2,
              duration: 0.6
            }}>

            Exclusive Offers & Bank Deals
          </motion.h1>
          <motion.p
            className="text-xl text-blue-100"
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.3,
              duration: 0.6
            }}>

            Upgrade your home today, pay later.
          </motion.p>
        </div>
      </motion.div>

      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible">

        {/* Installment Plans */}
        <motion.div
          className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
          variants={itemVariants}
          whileHover={{
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
          }}
          transition={{
            duration: 0.3
          }}>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <motion.div
                className="flex items-center gap-3 mb-4"
                initial={{
                  opacity: 0,
                  x: -20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                transition={{
                  delay: 0.4
                }}>

                <motion.div
                  whileHover={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 0.6
                  }}>

                  <CreditCard className="h-8 w-8 text-primary" />
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900">
                  0% Interest Payment Plans
                </h2>
              </motion.div>
              <motion.p
                className="text-lg text-gray-600 mb-6"
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                transition={{
                  delay: 0.5
                }}>

                Use your Credit Card to pay in monthly installments up to 12 or
                24 months. We accept Sampath, Commercial, HNB, and other major
                credit cards.
              </motion.p>
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{
                  opacity: 0,
                  y: 10
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: 0.6
                }}>

                {['Sampath Bank', 'Commercial Bank', 'HNB', 'Seylan'].map(
                  (bank, index) =>
                  <motion.div
                    key={bank}
                    className="px-4 py-2 bg-gray-100 rounded text-gray-600 font-medium"
                    initial={{
                      opacity: 0,
                      scale: 0.8
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1
                    }}
                    transition={{
                      delay: 0.7 + index * 0.1
                    }}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: '#f0f9ff'
                    }}>

                      {bank}
                    </motion.div>

                )}
              </motion.div>
            </div>
            <motion.div
              className="bg-gray-50 p-8 md:p-12 flex items-center justify-center"
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                delay: 0.5
              }}>

              <motion.img
                src="https://s3.ap-southeast-1.amazonaws.com/static.combank.cloud/photos/shares/News%20and%20Events/2021/November/visa-payments.jpg"
                alt="Payment methods"
                className="rounded-lg shadow-md max-w-full h-auto"
                whileHover={{
                  scale: 1.05
                }}
                transition={{
                  duration: 0.3
                }} />

            </motion.div>
          </div>
        </motion.div>

        {/* Clearance Sale */}
        <motion.div
          className="bg-danger/5 rounded-2xl border border-danger/20 overflow-hidden"
          variants={itemVariants}
          whileHover={{
            boxShadow: '0 10px 40px rgba(211,47,47,0.1)'
          }}
          transition={{
            duration: 0.3
          }}>

          <div className="p-8 md:p-12 text-center">
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 bg-danger text-white rounded-full mb-6"
              whileHover={{
                rotate: 360,
                scale: 1.1
              }}
              transition={{
                duration: 0.6
              }}>

              <Percent className="h-8 w-8" />
            </motion.div>
            <motion.h2
              className="text-3xl font-bold text-gray-900 mb-4"
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.3
              }}>

              Clearance Corner
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 max-w-2xl mx-auto mb-8"
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.4
              }}>

              Discounts up to 40% on display items and last-season stocks. Grab
              them before they're gone!
            </motion.p>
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
                delay: 0.5
              }}
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}>

              <Link to="/shop">
                <Button variant="danger" size="lg">
                  View Clearance Items
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>);

}