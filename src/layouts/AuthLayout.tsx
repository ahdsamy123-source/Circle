
import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 flex items-center justify-center">

      <div className="w-full [max-w-[1250px] [min-h-[750px] grid md:grid-cols-[0.9fr_1.1fr] bg-[#111114] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">

        {/* Left Side */}
        <div className="relative flex flex-col justify-between p-8 md:p-12 lg:p-16 bg-[#15151b] border-b md:border-b-0 md:border-r border-white/10">

          <div>
            <Link to="/" className="text-3xl font-bold tracking-tight">
              circle<span className="text-violet-500">.</span>
            </Link>

            <p className="text-gray-500 text-xs tracking-[3px] mt-2 uppercase">
              Social Connection Platform
            </p>
          </div>

          <div className="my-12">

            <div className="inline-flex items-center gap-2 border border-violet-500/20 bg-violet-500/10 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-500"></span>
              <span className="text-violet-300 text-xs">
                Your community starts here
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight">
              Find your
              <br />
              people.
              <br />
              <span className="text-violet-500">Build your</span>
              <br />
              circle.
            </h1>

            <p className="text-gray-400 leading-7 mt-7 max-w-md">
              Connect with people who matter, share your
              everyday moments, and discover conversations
              that make a difference.
            </p>

            <div className="mt-12 space-y-6">

              <div className="flex gap-4 items-center">
                <div className="w-11 h-11 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 text-lg">
                  01
                </div>
                <div>
                  <h3 className="font-semibold text-white">Connect</h3>
                  <p className="text-gray-500 text-sm">Meet people and build relationships.</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-11 h-11 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 text-lg">
                  02
                </div>
                <div>
                  <h3 className="font-semibold text-white">Share</h3>
                  <p className="text-gray-500 text-sm">Share your thoughts and daily moments.</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-11 h-11 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 text-lg">
                  03
                </div>
                <div>
                  <h3 className="font-semibold text-white">Discover</h3>
                  <p className="text-gray-500 text-sm">Explore new ideas and communities.</p>
                </div>
              </div>

            </div>
          </div>

          <p className="text-gray-600 text-xs">
            © 2026 Circle. All rights reserved.
          </p>

        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">

          <div className="md:hidden mb-10">
            <Link to="/" className="text-3xl font-bold">
              circle<span className="text-violet-500">.</span>
            </Link>
          </div>

          <Outlet />

        </div>

      </div>
    </div>
  );
}
