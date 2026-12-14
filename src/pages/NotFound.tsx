import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="board flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-display text-[clamp(3.5rem,12vw,6rem)] font-black leading-[0.9]">Foul ball</h1>
        <p className="mt-4 text-muted-foreground">There is no page at this address (error 404).</p>
        <a href="/" className="btn-primary mt-8">
          Back to the home page
        </a>
      </div>
    </main>
  );
};

export default NotFound;
