import {
  MagnifyingGlassIcon,
  BellIcon,
  CurrencyRupeeIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";

export default function Navbar() {
  return (
    <header className="bg-blue-900 text-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left - Logo */}
        <div className="flex items-center gap-3">
          <img
            src="/vercel.svg"
            alt="Distributor Logo"
            className="h-10 w-10 rounded-md border border-white"
          />
          <span className="bg-blue-800 px-1 py-1 rounded-md text-sm border border-blue-500">
            <img src="logo.jpg" className="h-10 w-25 rounded-md" alt="" />
          </span>
        </div>

        {/* Center - Search Bar */}
        <div className="flex items-center bg-blue-800 rounded-md overflow-hidden w-1/2">
          <input
            type="text"
            placeholder="Search Investor, Scheme, Transaction, etc"
            className="bg-transparent px-4 py-2 w-full text-sm focus:outline-none"
          />
          <button className="bg-blue-700 px-3 py-2">
            <MagnifyingGlassIcon className="h-5 w-5 text-white" />
          </button>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-4">
          {/* Initiate Transaction */}
          <button className="flex items-center gap-1 hover:bg-blue-800 px-3 py-2 rounded-md">
            <div className="flex flex-col items-center justify-between">
                <CurrencyRupeeIcon className="h-5 w-5" />
            <span className="text-sm">Initiate Transaction</span>
            </div>
            
          </button>

          {/* Add user */}
          <button className="flex items-center gap-1 hover:bg-blue-800 px-3 py-2 rounded-md">
            <div className="flex flex-col items-center justify-between">
                <UserPlusIcon className="h-5 w-5" />
                <span className="text-sm">Add Investor</span>
            </div>
            
          </button>

          {/* Notifications */}
          <div className="relative">
            <BellIcon className="h-6 w-6" />
            <span className="absolute -top-1 -right-2 bg-red-500 text-xs rounded-full px-1">
              105
            </span>
          </div>

          {/* user Image */}
          <img
            src="/user.png"
            alt="User"
            className="h-8 w-8 rounded-full border-2 border-white"
          />
        </div>
      </nav>
    </header>
  );
}
