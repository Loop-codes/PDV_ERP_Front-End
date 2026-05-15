import { Navigate, Outlet, useNavigate, useLocation } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import {
  LayoutDashboard,
  ShoppingCart,
  DollarSign,
  FileText,
  Users,
  Package,
  Archive,
  LogOut,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

export function RootLayout() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/frente-caixa', icon: ShoppingCart, label: 'Frente de Caixa' },
    { path: '/abrir-fechar-caixa', icon: DollarSign, label: 'Abrir/Fechar Caixa' },
    { path: '/relatorio-caixa', icon: FileText, label: 'Relatório de Caixa' },
    { path: '/produtos', icon: Package, label: 'Cadastro de Produtos' },
    { path: '/estoque', icon: Archive, label: 'Controle de Estoque' },
    { path: '/usuarios', icon: Users, label: 'Gestão de Usuários' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-green-600 to-green-700 text-white transition-all duration-300 flex flex-col`}
      >
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-green-500">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-green-600 font-bold text-xl">T</span>
              </div>
              <div>
                <h1 className="font-bold text-lg">Trimar</h1>
                <p className="text-xs text-green-100">PDV + ERP</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-green-500 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'hover:bg-green-500 text-green-50'
                }`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon size={20} className="flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-green-500">
          {sidebarOpen && (
            <div className="mb-3 px-2">
              <p className="text-sm text-green-100">Usuário</p>
              <p className="font-medium truncate">{user?.nome}</p>
              <p className="text-xs text-green-200">{user?.tipo}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500 transition-colors"
            title={!sidebarOpen ? 'Sair' : undefined}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {sidebarOpen && <span>Sair</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
