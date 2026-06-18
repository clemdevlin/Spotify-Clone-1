// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[var(--color-bg-base)] text-[var(--color-text-base)] overflow-hidden select-none">
      {/* Subtle Spotify gradient noise effect in the background */}
      <div className="absolute inset-0 noise opacity-40 pointer-events-none" />
      
      {/* Decorative ambient green glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[var(--color-spotify-green)] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center text-center px-6 max-w-md">
        {/* Animated Equalizer Visual Icon */}
        <div className="flex items-end gap-1.5 justify-center mb-8 h-12 w-16">
          <div className="equalizer-bar" style={{ animationDuration: '1.2s' }}></div>
          <div className="equalizer-bar" style={{ animationDuration: '0.8s', height: '24px' }}></div>
          <div className="equalizer-bar" style={{ animationDuration: '1.4s', height: '18px' }}></div>
          <div className="equalizer-bar" style={{ animationDuration: '0.9s', height: '28px' }}></div>
          <div className="equalizer-bar" style={{ animationDuration: '1.1s' }}></div>
        </div>

        {/* Logo Text / Error Code */}
        <div className="flex items-center gap-2 mb-2">
          <svg
            className="w-8 h-8 text-[var(--color-spotify-green)]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424c-.18.295-.565.387-.86.207-2.377-1.454-5.37-1.783-8.894-.982-.336.075-.668-.135-.744-.47-.075-.336.135-.668.47-.743 3.856-.88 7.15-.51 9.822 1.13.295.178.387.563.206.858zm1.225-2.72c-.227.367-.707.487-1.074.26-2.72-1.672-6.87-2.157-10.082-1.182-.413.125-.847-.107-.972-.52-.125-.413.107-.847.52-.972 3.676-1.115 8.25-.57 11.35 1.34.366.226.486.706.258 1.074zm.105-2.834C14.383 8.8 8.44 8.604 5.005 9.647c-.527.16-1.085-.14-1.245-.668-.16-.527.14-1.085.668-1.245 3.943-1.197 10.512-.97 14.586 1.45.475.282.63.896.348 1.37-.282.475-.896.63-1.37.348z" />
          </svg>
          <span className="text-sm font-bold tracking-widest text-[var(--color-text-subdued)] uppercase">
            Error 404
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-[var(--color-text-base)]">
          Page not found
        </h1>

        {/* Description */}
        <p className="text-sm md:text-base text-[var(--color-text-subdued)] font-medium mb-8 leading-relaxed">
          We can’t seem to find the page you’re looking for. Try going back to your Home dashboard.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          <Link
            href="/"
            className="w-full sm:w-auto px-8 py-3.5 bg-[var(--color-spotify-green)] hover:bg-[var(--color-spotify-green-bright)] text-[#000000] font-bold rounded-full text-center transition-all duration-200 transform hover:scale-[1.04] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
          >
            Home
          </Link>
          
          <Link
            href="/help"
            className="w-full sm:w-auto px-8 py-3.5 text-[var(--color-text-base)] hover:text-[var(--color-text-base)] font-bold rounded-full text-center transition-all duration-200 hover:scale-[1.04] active:scale-[0.98] bg-transparent hover:bg-[var(--color-bg-elevated-highlight)] focus:outline-none"
          >
            Help Center
          </Link>
        </div>
      </main>

      {/* Discrete bottom brand disclaimer */}
      <footer className="absolute bottom-6 text-center w-full px-4">
        <p className="text-xs text-[var(--color-essential-subdued)] tracking-wider">
          &copy; {new Date().getFullYear()} Spotify AB
        </p>
      </footer>
    </div>
  );
}