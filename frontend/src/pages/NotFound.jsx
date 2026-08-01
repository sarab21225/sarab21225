import { Link } from "react-router-dom";
import { House, ArrowLeft } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you're looking for doesn't exist." />
      <section className="min-h-screen grid place-items-center px-6 grain relative overflow-hidden" data-testid="not-found-page">
        <div className="text-center max-w-lg">
          <p className="font-serif text-[9rem] leading-none font-semibold text-brand/15">404</p>
          <h1 className="font-serif text-3xl md:text-4xl font-medium text-brand-navy -mt-6">
            This page took a wrong turn
          </h1>
          <p className="text-slate-600 mt-4">
            The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you back on track.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link to="/" data-testid="notfound-home-btn">
              <Button className="rounded-full bg-brand hover:bg-brand-hover text-white h-12 px-6">
                <House size={18} className="mr-2" /> Back to Home
              </Button>
            </Link>
            <Link to="/contact" data-testid="notfound-contact-btn">
              <Button variant="outline" className="rounded-full border-2 border-brand text-brand hover:bg-brand hover:text-white h-12 px-6 bg-transparent">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
