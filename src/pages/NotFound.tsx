import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-screen flex justify-center items-center overflow-hidden">
      <div className="text-center px-4">
        <p className="text-base font-semibold text-red-600">404</p>

        <h1 className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-gray-900 break-words">
          Page not found
        </h1>

        <p className="mt-6 text-lg text-gray-500 sm:text-xl">
          Sorry, we couldn’t find the page you’re looking for.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a className="rounded-md bg-red-600 px-4 py-2 text-white">
            Go back home
          </a>
          <a className="text-sm font-semibold text-gray-900">
            Contact support →
          </a>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
