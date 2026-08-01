import Navbar from '../components/layout/Navbar';
// import Hero from '../components/sections/Hero';
/**
 * MainLayout
 * Wraps every page with the fixed Navbar. Footer will be added once
 * its section is built.
 */
export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-paper-50">
      <Navbar />
     
      <main>{children}</main>
    </div>
  );
}
