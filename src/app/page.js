import Nav from "@/components/Nav";
import Populaire from "@/components/Populaire";
import Nauveaux from "@/components/Nauveaux"
import Footer from "@/components/Footer";
import Hero from "@/components/Hero"

export default function Home() {
  return (
    <>
      <Nav />
      <Hero></Hero>
      <Populaire />
      <Nauveaux></Nauveaux>
      <Footer></Footer>
    </>
  );
}