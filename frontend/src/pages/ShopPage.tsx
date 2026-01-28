import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, Search, Sparkles, Flame } from 'lucide-react'; // ✅ ADDED Sparkles & Flame icons
import { motion } from 'framer-motion';
import { ProductCard } from '../components/products/ProductCard';
import { useAdmin } from '../context/AdminContext'; 
import { categories } from '../data/categories';

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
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
      duration: 0.4
    }
  }
};

export function ShopPage() {
  const { products } = useAdmin(); 
  
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(''); 

  // ✅ ADDED: State for Special Filters
  const [showNewOnly, setShowNewOnly] = useState(false);
  const [showHotOnly, setShowHotOnly] = useState(false);

  const currentCategory = searchParams.get('category');
  const currentSubCategory = searchParams.get('subcategory');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category Filters
      if (currentCategory && product.category !== currentCategory) return false;
      if (currentSubCategory && product.subCategory !== currentSubCategory) return false;
      
      // Search Filter
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(term);
        const matchesCat = product.category.toLowerCase().includes(term);
        const matchesSub = product.subCategory?.toLowerCase().includes(term);
        
        if (!matchesName && !matchesCat && !matchesSub) return false;
      }

      // ✅ ADDED: Special Tag Filters Logic
      if (showNewOnly && !(product.isNew || product.isNewArrival)) return false;
      if (showHotOnly && !product.isHot) return false;

      return true;
    });
  }, [currentCategory, currentSubCategory, products, searchTerm, showNewOnly, showHotOnly]); // ✅ Dependencies updated

  const handleCategoryChange = (category: string | null) => {
    if (category) {
      setSearchParams({
        category
      });
    } else {
      setSearchParams({});
    }
    setIsMobileFiltersOpen(false);
  };

  const handleSubCategoryChange = (subCategory: string | null) => {
    if (subCategory) {
      const parentCat = categories.find((c) =>
      c.subCategories.includes(subCategory)
      );
      if (parentCat) {
        setSearchParams({
          category: parentCat.name,
          subcategory: subCategory
        });
      } else {
        setSearchParams({
          subcategory: subCategory
        });
      }
    } else {
      if (currentCategory) {
        setSearchParams({
          category: currentCategory
        });
      } else {
        setSearchParams({});
      }
    }
    setIsMobileFiltersOpen(false);
  };

  // ✅ Helper to Clear All Filters
  const clearAllFilters = () => {
    setSearchParams({});
    setSearchTerm('');
    setShowNewOnly(false);
    setShowHotOnly(false);
    setIsMobileFiltersOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.5
        }}>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Browse Our Collection
          </h1>
          <p className="text-gray-600 mt-2">
            High-quality wood work and reliable home appliances.
          </p>
        </div>

        {/* Search Bar UI */}
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
          />
        </div>

        <motion.button
          whileHover={{
            scale: 1.05
          }}
          whileTap={{
            scale: 0.95
          }}
          className="md:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
          onClick={() => setIsMobileFiltersOpen(true)}>

          <Filter className="h-4 w-4" />
          Filters
        </motion.button>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters - Desktop */}
        <motion.aside
          className="hidden md:block w-64 flex-shrink-0 space-y-8"
          initial={{
            opacity: 0,
            x: -20
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 0.5,
            delay: 0.2
          }}>

          {/* ✅ ADDED: Special Filters Section (Desktop) */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Special</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded transition-colors">
                <input 
                  type="checkbox" 
                  checked={showNewOnly} 
                  onChange={(e) => setShowNewOnly(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="flex items-center gap-1.5 text-sm text-gray-700">
                  <Sparkles className="h-3.5 w-3.5 text-blue-500" /> New Arrivals
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-1 rounded transition-colors">
                <input 
                  type="checkbox" 
                  checked={showHotOnly} 
                  onChange={(e) => setShowHotOnly(e.target.checked)}
                  className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500"
                />
                <span className="flex items-center gap-1.5 text-sm text-gray-700">
                  <Flame className="h-3.5 w-3.5 text-orange-500" /> Hot Selling
                </span>
              </label>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Categories
            </h3>
            <div className="space-y-6">
              {categories.map((category) =>
              <div key={category.id}>
                  <motion.button
                  whileHover={{
                    x: 5
                  }}
                  onClick={() => handleCategoryChange(category.name)}
                  className={`text-base font-medium mb-2 hover:text-primary transition-colors ${currentCategory === category.name ? 'text-primary' : 'text-gray-900'}`}>

                    {category.name}
                  </motion.button>
                  <ul className="space-y-2 pl-2 border-l-2 border-gray-100">
                    {category.subCategories.map((sub) =>
                  <li key={sub}>
                        <motion.button
                      whileHover={{
                        x: 3
                      }}
                      onClick={() => handleSubCategoryChange(sub)}
                      className={`text-sm hover:text-primary transition-colors ${currentSubCategory === sub ? 'text-primary font-medium' : 'text-gray-500'}`}>

                          {sub}
                        </motion.button>
                      </li>
                  )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {(currentCategory || currentSubCategory || searchTerm || showNewOnly || showHotOnly) &&
          <motion.button
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            onClick={clearAllFilters} // ✅ Updated to use new clear function
            className="text-sm text-danger hover:text-red-700 font-medium flex items-center gap-1">

            <X className="h-4 w-4" />
            Clear all filters
          </motion.button>
          }
        </motion.aside>

        {/* Mobile Filters Drawer */}
        {isMobileFiltersOpen &&
        <motion.div
          className="fixed inset-0 z-40 flex md:hidden"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}>

            <motion.div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsMobileFiltersOpen(false)}
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }} />

            <motion.div
            className="relative ml-auto w-full max-w-xs bg-white p-6 shadow-xl"
            initial={{
              x: '100%'
            }}
            animate={{
              x: 0
            }}
            transition={{
              type: 'spring',
              damping: 25
            }}>

              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-medium text-gray-900">Filters</h2>
                <button onClick={() => setIsMobileFiltersOpen(false)}>
                  <X className="h-6 w-6 text-gray-400" />
                </button>
              </div>

              {/* ✅ ADDED: Special Filters Section (Mobile) */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Special</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={showNewOnly} onChange={(e) => setShowNewOnly(e.target.checked)} className="rounded border-gray-300" />
                    <span className="text-sm flex items-center gap-1"><Sparkles className="h-3 w-3 text-blue-500"/> New Arrivals</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={showHotOnly} onChange={(e) => setShowHotOnly(e.target.checked)} className="rounded border-gray-300" />
                    <span className="text-sm flex items-center gap-1"><Flame className="h-3 w-3 text-orange-500"/> Hot Selling</span>
                  </label>
                </div>
              </div>

              <div className="space-y-6">
                {categories.map((category) =>
              <div key={category.id}>
                    <button
                  onClick={() => handleCategoryChange(category.name)}
                  className={`text-base font-medium mb-2 block ${currentCategory === category.name ? 'text-primary' : 'text-gray-900'}`}>

                      {category.name}
                    </button>
                    <ul className="space-y-2 pl-4">
                      {category.subCategories.map((sub) =>
                  <li key={sub}>
                          <button
                      onClick={() => handleSubCategoryChange(sub)}
                      className={`text-sm block py-1 ${currentSubCategory === sub ? 'text-primary font-medium' : 'text-gray-500'}`}>

                            {sub}
                          </button>
                        </li>
                  )}
                    </ul>
                  </div>
              )}
              </div>

              <button
                onClick={clearAllFilters} // ✅ Updated to use new clear function
                className="mt-8 w-full py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">

                  Clear all filters
                </button>
            </motion.div>
          </motion.div>
        }

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ?
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible">

              {filteredProducts.map((product) =>
            <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
            )}
            </motion.div> :

          <motion.div
            className="text-center py-12"
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}>

              <p className="text-lg text-gray-500">
                No products found matching your criteria.
              </p>
              <motion.button
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              onClick={clearAllFilters} // ✅ Updated to use new clear function
              className="mt-4 text-primary font-medium hover:underline">

                Clear filters
              </motion.button>
            </motion.div>
          }
        </div>
      </div>
    </div>
  );
}