'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import {
  User,
  ShoppingCart,
  Settings,
  CirclePower,
  ChevronsLeft,
  ChevronsRight,
  PlusIcon,
  Search
} from 'lucide-react'
import Link from 'next/link'

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [userName, setUserName] = useState('')
  const [openMenus, setOpenMenus] = useState<string[]>([])

  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    router.refresh()
  }, [pathname])

  // 🔥 Recarrega usuário ao mudar rota (resolve botão voltar)
  useEffect(() => {
    const storedUser = localStorage.getItem('user')

    if (storedUser) {
      const user = storedUser
      setUserName(user)
    }
  }, [pathname])

  // 🔥 Mantém submenu sincronizado com a rota
  useEffect(() => {
    if (pathname.startsWith('/orders')) {
      setOpenMenus(prev =>
        prev.includes('Pedidos') ? prev : [...prev, 'Pedidos']
      )
    }
  }, [pathname])

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    localStorage.clear()
    router.push('/login')
  }

  function toggleMenu(name: string) {
    setOpenMenus(prev =>
      prev.includes(name)
        ? prev.filter(i => i !== name)
        : [...prev, name]
    )
  }

  const menuItems = [
    {
      name: 'Pedidos',
      icon: ShoppingCart,
      children: [
        { name: 'Novo Pedido', icon: PlusIcon, path: '/orders/new' },
        { name: 'Consultar Pedido', icon: Search, path: '/orders' }
      ]
    },
    { name: 'Meus Dados', icon: User, path: '/users' },
    { name: 'Configurações', icon: Settings, path: '/settings' },
  ]

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <aside className={`bg-black text-white flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>

        {/* TOPO */}
        <div className="flex items-center justify-between p-4">
          {!collapsed && (
            <span className="text-xl font-bold">
              Bem-vindo, {userName}
            </span>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 hover:bg-gray-800 rounded-md"
          >
            {!collapsed ? <ChevronsLeft size={20} /> : <ChevronsRight size={20} />}
          </button>
        </div>

        {/* MENU */}
        <nav className="flex flex-col gap-1 px-2">
          {menuItems.map(item => {
            const Icon = item.icon

            // 🔥 Derivação inteligente (rota manda mais que estado)
            const isRouteActive = item.children
              ? pathname.startsWith('/orders')
              : pathname === item.path

            const isOpen =
              item.children &&
              (pathname.startsWith('/orders') || openMenus.includes(item.name))

            // 🔽 ITEM COM SUBMENU
            if (item.children) {
              return (
                <div key={item.name}>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`flex items-center justify-between w-full p-3 rounded-md ${isRouteActive ? 'bg-gray-800' : 'hover:bg-gray-800'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={20} />
                      {!collapsed && <span>{item.name}</span>}
                    </div>

                    {!collapsed && (
                      <span className="text-sm">
                        {isOpen ? '−' : '+'}
                      </span>
                    )}
                  </button>

                  {/* SUBMENU */}
                  {isOpen && !collapsed && (
                    <div className="ml-8 flex flex-col">
                      {item.children.map(sub => {
                        const SubIcon = sub.icon
                        const isActive = pathname === sub.path

                        return (
                          <Link
                            key={sub.name}
                            href={sub.path}
                            className={`flex items-center gap-2 p-2 text-sm rounded-md ${isActive ? 'bg-gray-700' : 'hover:bg-gray-700'
                              }`}
                          >
                            {SubIcon && <SubIcon size={16} />}
                            {sub.name}
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            }

            // 🔽 ITEM NORMAL
            return (
              <Link
                key={item.name}
                href={item.path!}
                className={`flex items-center gap-3 p-3 rounded-md ${isRouteActive ? 'bg-gray-800' : 'hover:bg-gray-800'
                  }`}
              >
                <Icon size={20} />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            )
          })}
        </nav>

        {/* LOGOUT */}
        <div className="mt-auto p-2">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 w-full rounded-md hover:bg-red-600 transition"
          >
            <CirclePower size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* CONTENT */}
      <main className="flex-1 bg-black p-6 overflow-auto">
        {children}
      </main>
    </div>
  )
}