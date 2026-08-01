import Hero from '../components/sections/Hero';
import Products from '../components/sections/Products';
import Plans from '../components/sections/Plans';
import Services from '../components/sections/Services';
// import Courses from '../components/sections/Courses';

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Plans />
      <Services />
      {/* <Courses /> */}
    </>
  );
}
