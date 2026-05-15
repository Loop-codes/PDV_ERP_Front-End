import { useState } from "react";
import { TrendingDown, TrendingUp, AlertTriangle, Package } from "lucide-react";

export function ControleEstoque() {
  const [produtos] = useState([
    { id: '1', nome: 'Produto A', codigo: '001', estoque: 45, minimo: 20, status: 'ok' },
    { id: '2', nome: 'Produto B', codigo: '002', estoque: 15, minimo: 20, status: 'baixo' },
    { id: '3', nome: 'Produto C', codigo: '003', estoque: 78, minimo: 30, status: 'ok' },
    { id: '4', nome: 'Produto D', codigo: '004', estoque: 5, minimo: 15, status: 'critico' },
    { id: '5', nome: 'Produto E', codigo: '005', estoque: 102, minimo: 50, status: 'ok' },
  ]);

  const [movimentacoes] = useState([
    { id: 1, produto: 'Produto A', tipo: 'entrada', quantidade: 50, data: '07/05/2026', motivo: 'Compra' },
    { id: 2, produto: 'Produto B', tipo: 'saida', quantidade: 10, data: '07/05/2026', motivo: 'Venda' },
    { id: 3, produto: 'Produto C', tipo: 'entrada', quantidade: 30, data: '06/05/2026', motivo: 'Reposição' },
    { id: 4, produto: 'Produto D', tipo: 'saida', quantidade: 8, data: '06/05/2026', motivo: 'Venda' },
  ]);

  const produtosBaixoEstoque = produtos.filter(p => p.status === 'baixo' || p.status === 'critico');

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Controle de Estoque</h1>
        <p className="text-gray-500 mt-1">Monitore e gerencie o estoque de produtos</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Package className="text-white" size={24} />
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-1">Total em Estoque</p>
          <p className="text-3xl font-bold text-gray-800">245 un</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-white" size={24} />
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-1">Entradas Hoje</p>
          <p className="text-3xl font-bold text-green-600">80 un</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <TrendingDown className="text-white" size={24} />
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-1">Saídas Hoje</p>
          <p className="text-3xl font-bold text-orange-600">18 un</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
              <AlertTriangle className="text-white" size={24} />
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-1">Estoque Baixo</p>
          <p className="text-3xl font-bold text-red-600">{produtosBaixoEstoque.length}</p>
        </div>
      </div>

      {/* Alertas de Estoque Baixo */}
      {produtosBaixoEstoque.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-red-600" size={24} />
            <h2 className="text-xl font-bold text-red-800">Produtos com Estoque Baixo</h2>
          </div>
          <div className="space-y-3">
            {produtosBaixoEstoque.map((produto) => (
              <div key={produto.id} className="bg-white rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{produto.nome}</p>
                  <p className="text-sm text-gray-500">Código: {produto.codigo}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${produto.status === 'critico' ? 'text-red-600' : 'text-orange-600'}`}>
                    {produto.estoque} unidades
                  </p>
                  <p className="text-sm text-gray-500">Mínimo: {produto.minimo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Produtos em Estoque */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Estoque Atual</h2>
          <div className="space-y-4">
            {produtos.map((produto) => (
              <div key={produto.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{produto.nome}</p>
                  <p className="text-sm text-gray-500">Cód: {produto.codigo}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">{produto.estoque} un</p>
                  <div className="w-32 h-2 bg-gray-200 rounded-full mt-1">
                    <div
                      className={`h-full rounded-full ${
                        produto.status === 'critico' ? 'bg-red-500' :
                        produto.status === 'baixo' ? 'bg-orange-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${Math.min((produto.estoque / (produto.minimo * 2)) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Últimas Movimentações</h2>
          <div className="space-y-4">
            {movimentacoes.map((mov) => (
              <div key={mov.id} className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  mov.tipo === 'entrada' ? 'bg-green-100' : 'bg-orange-100'
                }`}>
                  {mov.tipo === 'entrada'
                    ? <TrendingUp className="text-green-600" size={20} />
                    : <TrendingDown className="text-orange-600" size={20} />
                  }
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{mov.produto}</p>
                  <p className="text-sm text-gray-500">{mov.motivo} • {mov.data}</p>
                </div>
                <p className={`font-bold ${mov.tipo === 'entrada' ? 'text-green-600' : 'text-orange-600'}`}>
                  {mov.tipo === 'entrada' ? '+' : '-'}{mov.quantidade} un
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
