import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft, Compass, Mail } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-white to-amber-50 dark:from-slate-950 dark:via-slate-900 dark:to-stone-950"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-stone-100 dark:bg-stone-800 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-amber-100 dark:bg-amber-800 rounded-full opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-amber-100 dark:bg-amber-800 rounded-full opacity-30 animate-pulse delay-2000"></div>
        <div className="absolute bottom-60 right-10 w-12 h-12 bg-amber-200 dark:bg-amber-700 rounded-full opacity-25 animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10 py-20">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Icon */}
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-stone-200 to-amber-200 dark:from-stone-700 dark:to-amber-700 rounded-full blur-lg opacity-40 scale-110"></div>
            <div className="relative flex items-center justify-center w-24 h-24 bg-white dark:bg-slate-800 rounded-full mx-auto shadow-xl border-4 border-white dark:border-slate-800 ring-4 ring-stone-100 dark:ring-stone-900">
              <Compass size={40} className="text-stone-600 dark:text-stone-400" />
            </div>
          </div>

          {/* 404 */}
          <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-stone-700 via-amber-600 to-amber-500 dark:from-stone-200 dark:via-amber-300 dark:to-amber-400 bg-clip-text text-transparent">
            404
          </h1>

          {/* Message */}
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-semibold">
              Page Not Found
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
              The page you're looking for doesn't exist or may have been moved.
              Let's get you back on track.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Requested path:{" "}
              <code className="px-2 py-1 bg-white dark:bg-slate-800 rounded-md border border-stone-100 dark:border-stone-800 text-stone-700 dark:text-stone-300 font-mono break-all">
                {location.pathname}
              </code>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to="/"
              className="bg-gradient-to-r from-stone-600 to-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-200 shadow-lg hover:shadow-xl hover:from-stone-700 hover:to-amber-700 inline-flex items-center gap-2 justify-center"
            >
              <Home size={18} />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="border-2 border-stone-600 text-stone-600 dark:border-stone-400 dark:text-stone-300 px-8 py-3 rounded-full font-semibold bg-gradient-to-r from-stone-50 to-amber-50 dark:from-stone-950 dark:to-amber-950 hover:from-stone-600 hover:to-amber-600 hover:text-white hover:border-transparent dark:hover:text-white dark:hover:border-transparent transition-all duration-200 inline-flex items-center gap-2 justify-center"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>
          </div>

          {/* Help note */}
          <p className="text-sm text-gray-500 dark:text-gray-400 pt-4">
            Think this is a mistake?{" "}
            <a
              href="mailto:shoaibrayeen.me@gmail.com"
              className="inline-flex items-center gap-1 text-stone-600 dark:text-stone-400 font-medium hover:text-stone-700 dark:hover:text-stone-300 hover:underline"
            >
              <Mail size={14} />
              Let me know
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
