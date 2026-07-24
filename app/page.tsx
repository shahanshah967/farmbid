import Footer from './components/Footer'
import Features from './components/Features'
import Hero from './components/Hero'
import Navbar from './components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </>
  );
}





// import Navbar from "@/components/Navbar";
// import Hero from "@/components/Hero";
// import Features from "@/components/Features";
// import Footer from "@/components/Footer";

// export default function Home() {
//   return (
//     <main className="bg-white text-gray-900">
//       <Navbar />
//       <Hero />
//       <Features />
//       <Footer />
//     </main>
//   );
// }