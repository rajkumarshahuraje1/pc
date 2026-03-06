import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStats from "@/components/TrustStats";
import Fleet from "@/components/Fleet";
import Destinations from "@/components/Destinations";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustStats />
        <Fleet />
        <Destinations />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
