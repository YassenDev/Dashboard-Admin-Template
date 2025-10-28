import React from 'react'
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  CreditCard 
} from 'lucide-react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/', active: true },
  { icon: Users, label: 'Users', path: '/users' },
  { icon: Package, label: 'Products', path: '/products' },
  { icon: ShoppingCart, label: 'Orders', path: '/orders' },
  { icon: CreditCard, label: 'Payments', path: '/payments' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Settings, label: 'Settings', path: '/settings' },
]

const Sidebar = ({ isOpen }) => {
  const sideItems = isOpen ? menuItems : menuItems.slice(0, 1)
  
  return (
    <aside className={`
      bg-gradient-to-b from-slate-900 to-slate-800 text-white 
      transition-all duration-300 ease-in-out
      ${isOpen ? 'w-64' : 'w-20'}
      flex flex-col
    `}>
      {/* Logo */}
      <div className="p-6 flex items-center border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="bg-primary-500 p-2 rounded-lg">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          {isOpen && <h1 className="text-xl font-bold">AdminPanel</h1>}
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-2">
        {sideItems.map((item, index) => {
          const Icon = item.icon
          return (
            <a
              key={index}
              href={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                ${item.active 
                  ? 'bg-primary-500 text-white' 
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </a>
          )
        })}
      </nav>

      {/* User Profile */}
      {isOpen && (
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-700/50">
            <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center">
              <span className="text-sm font-semibold">A</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-slate-400">admin@example.com</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}

export default Sidebar

