import { DollarSign, ShoppingCart, Package, TrendingUp } from "lucide-react";

export function Dashboard() {
  const stats = [
    {
      label: 'Vendas Hoje',
      value: 'R$ 3.450,00',
      icon: DollarSign,
      color: 'bg-green-500',
      change: '+12%'
    },
    {
      label: 'Produtos Vendidos',
      value: '142',
      icon: ShoppingCart,
      color: 'bg-orange-500',
      change: '+8%'
    },
    {
      label: 'Produtos em Estoque',
      value: '1.234',
      icon: Package,
      color: 'bg-blue-500',
      change: '-3%'
    },
    {
      label: 'Ticket Médio',
      value: 'R$ 24,30',
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: '+5%'
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 mt-1">Visão geral do sistema</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={24} />
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Sales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Últimas Vendas</h2>
          <div className="space-y-4">
            {[
              { id: '#001', valor: 'R$ 45,90', hora: '14:30', items: 3 },
              { id: '#002', valor: 'R$ 120,50', hora: '14:25', items: 7 },
              { id: '#003', valor: 'R$ 32,00', hora: '14:18', items: 2 },
              { id: '#004', valor: 'R$ 89,90', hora: '14:10', items: 5 },
            ].map((venda) => (
              <div key={venda.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{venda.id}</p>
                  <p className="text-sm text-gray-500">{venda.items} itens • {venda.hora}</p>
                </div>
                <p className="font-bold text-green-600">{venda.valor}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Produtos Mais Vendidos</h2>
          <div className="space-y-4">
            {[
              { nome: 'Produto A', vendas: 45, valor: 'R$ 890,00' },
              { nome: 'Produto B', vendas: 38, valor: 'R$ 760,00' },
              { nome: 'Produto C', vendas: 32, valor: 'R$ 640,00' },
              { nome: 'Produto D', vendas: 27, valor: 'R$ 540,00' },
            ].map((produto, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{produto.nome}</p>
                  <p className="text-sm text-gray-500">{produto.vendas} vendas</p>
                </div>
                <p className="font-bold text-gray-700">{produto.valor}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
