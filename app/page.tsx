import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import FeaturedBusinesses from "@/components/sections/FeaturedBusinesses";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedBusinesses />
    </>
  );
}