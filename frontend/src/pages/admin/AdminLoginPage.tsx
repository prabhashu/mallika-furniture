import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
export function AdminLoginPage() {
  const navigate = useNavigate();
  const { adminLogin, isAdmin } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  // Redirect if already authenticated as admin
  useEffect(() => {
    if (isAdmin) {
      navigate('/admin/dashboard');
    }
  }, [isAdmin, navigate]);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoggingIn(true);
    const success = await adminLogin(username, password);
    if (success) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials. Access denied.');
    }
    setIsLoggingIn(false);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark via-gray-900 to-black flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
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
        className="absolute bottom-20 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut'
        }} />


      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6
        }}
        className="relative z-10 w-full max-w-md">

        {/* Logo */}
        <motion.div
          className="text-center mb-8"
          initial={{
            scale: 0.9
          }}
          animate={{
            scale: 1
          }}
          transition={{
            duration: 0.5
          }}>

          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-primary text-white font-bold text-2xl p-3 rounded-sm shadow-lg">
              NMF
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white text-2xl leading-none">
                MALLIKA
              </span>
              <span className="text-xs text-gray-400 tracking-wider">
                FURNITURE STORE
              </span>
            </div>
          </div>

          <motion.h1
            className="text-2xl font-bold text-white mb-2"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 0.2
            }}>

            Mallika Management Portal
          </motion.h1>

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
              delay: 0.3
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-danger/20 border border-danger/30 rounded-lg text-danger text-sm font-medium">

            <Shield className="h-4 w-4" />
            <span>🔒 Authorized Personnel Only</span>
          </motion.div>
        </motion.div>

        {/* Login Form */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.4,
            duration: 0.6
          }}
          className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                label="Administrator Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter username"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400" />

            </div>

            <div className="relative">
              <Input
                label="Secure Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter password"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400" />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-gray-400 hover:text-white transition-colors">

                {showPassword ?
                <EyeOff className="h-5 w-5" /> :

                <Eye className="h-5 w-5" />
                }
              </button>
            </div>

            {error &&
            <motion.div
              initial={{
                opacity: 0,
                y: -10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="flex items-center gap-2 p-3 bg-danger/20 border border-danger/30 rounded-lg text-danger text-sm">

                <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </motion.div>
            }

            <Button
              type="submit"
              fullWidth
              variant="primary"
              disabled={isLoggingIn}
              className="bg-primary hover:bg-primary-hover">

              {isLoggingIn ? 'Authenticating...' : 'Access Dashboard'}
            </Button>
          </form>

          {/* Demo Credentials Info */}
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              delay: 0.6
            }}
            className="mt-6 p-4 bg-white/5 border border-white/10 rounded-lg">

            <p className="text-xs text-gray-400 text-center mb-2">
              Demo Credentials:
            </p>
            <p className="text-xs text-gray-300 text-center font-mono">
              Username: <span className="text-accent">admin</span> | Password:{' '}
              <span className="text-accent">mallika2024</span>
            </p>
          </motion.div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.7
          }}
          className="mt-8 text-center">

          <p className="text-sm text-gray-400">
            System monitored by{' '}
            <span className="text-accent font-semibold">Web Core EX</span>
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Unauthorized access attempts will be logged.
          </p>
        </motion.div>
      </motion.div>
    </div>);

}