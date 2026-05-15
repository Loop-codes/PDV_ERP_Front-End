import { Calendar, Download, Filter } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

export function RelatorioCaixa() {
  const vendasPorDia = [
    { dia: 'Seg', valor: 1200 },
    { dia: 'Ter', valor: 1800 },
    { dia: 'Qua', valor: 1500 },
    { dia: 'Qui', valor: 2100 },
    { dia: 'Sex', valor: 2400 },
    { dia: 'Sáb', valor: 3200 },
    { dia: 'Dom', valor: 2800 },
  ];

  const movimentacoes = [
    { id: 1, tipo: 'Venda', valor: 145.90, data: '07/05/2026', hora: '14:30', operador: 'João Silva' },
    { id: 2, tipo: 'Venda', valor: 89.50, data: '07/05/2026', hora: '14:15', operador: 'João Silva' },
    { id: 3, tipo: 'Sangria', valor: -500.00, data: '07/05/2026', hora: '14:00', operador: 'Admin' },
    { id: 4, tipo: 'Venda', valor: 234.80, data: '07/05/2026', hora: '13:45', operador: 'Maria Santos' },
    { id: 5, tipo: 'Venda', valor: 67.30, data: '07/05/2026', hora: '13:30', operador: 'Maria Santos' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Relatório de Caixa</h1>
          <p className="text-gray-500 mt-1">Análise detalhada das movimentações</p>
        </div>
        <button className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors shadow-lg">
          <Download size={20} />
          Exportar PDF
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Data Inicial</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                defaultValue="2026-05-01"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Data Final</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                defaultValue="2026-05-07"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Operador</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Todos</option>
              <option>João Silva</option>
              <option>Maria Santos</option>
              <option>Admin</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full flex items-center justify-center gap-2 bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900 transition-colors">
              <Filter size={18} />
              Filtrar
            </button>
          </div>
        </div>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Total de Vendas</p>
          <p className="text-3xl font-bold text-green-600">R$ 12.450,00</p>
          <p className="text-sm text-gray-500 mt-2">156 transações</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Sangrias</p>
          <p className="text-3xl font-bold text-orange-600">R$ 1.500,00</p>
          <p className="text-sm text-gray-500 mt-2">3 operações</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Saldo Final</p>
          <p className="text-3xl font-bold text-blue-600">R$ 10.950,00</p>
          <p className="text-sm text-gray-500 mt-2">Valor em caixa</p>
        </div>
      </div>

      {/* Gráfico */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Vendas por Dia da Semana</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={vendasPorDia}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="dia" />
            <YAxis />
            <Tooltip
              formatter={(value) => `R$ ${value}`}
              contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
            />
            <Bar dataKey="valor" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Movimentações */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Últimas Movimentações</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700 font-medium">#</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Tipo</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Data</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Hora</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Operador</th>
                <th className="text-right py-3 px-4 text-gray-700 font-medium">Valor</th>
              </tr>
            </thead>
            <tbody>
              {movimentacoes.map((mov) => (
                <tr key={mov.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-600">{mov.id}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      mov.tipo === 'Venda'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {mov.tipo}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{mov.data}</td>
                  <td className="py-3 px-4 text-gray-600">{mov.hora}</td>
                  <td className="py-3 px-4 text-gray-600">{mov.operador}</td>
                  <td className={`py-3 px-4 text-right font-medium ${
                    mov.valor >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    R$ {Math.abs(mov.valor).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
