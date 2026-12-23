import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import Container from '../ui/Container';
import AnimatedGridBg from './AnimatedGridBg';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';

export default function AppLayout() {
  const { pathname } = useLocation();

  return (
    <div className="relative flex min-h-svh flex-col bg-[#080b0a] text-[#e8f0eb]">
      <AnimatedGridBg />
      <ScrollToTop />
      <Navbar />

      <main className="relative z-10 flex-1 py-10 sm:py-14">
        <Container>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
