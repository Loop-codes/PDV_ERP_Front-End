import { useState } from "react";
import { Plus, Search, Edit2, Trash2, Package } from "lucide-react";

interface Produto {
  id: string;
  codigo: string;
  nome: string;
  categoria: string;
  preco: number;
  estoque: number;
}

export function CadastroProdutos() {
  const [busca, setBusca] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [produtos, setProdutos] = useState<Produto[]>([
    { id: '1', codigo: '001', nome: 'Produto A', categoria: 'Categoria 1', preco: 19.90, estoque: 45 },
    { id: '2', codigo: '002', nome: 'Produto B', categoria: 'Categoria 2', preco: 29.90, estoque: 32 },
    { id: '3', codigo: '003', nome: 'Produto C', categoria: 'Categoria 1', preco: 15.50, estoque: 78 },
    { id: '4', codigo: '004', nome: 'Produto D', categoria: 'Categoria 3', preco: 45.00, estoque: 12 },
  ]);

  const [formData, setFormData] = useState({
    codigo: '',
    nome: '',
    categoria: '',
    preco: '',
    estoque: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novoProduto: Produto = {
      id: String(produtos.length + 1),
      codigo: formData.codigo,
      nome: formData.nome,
      categoria: formData.categoria,
      preco: parseFloat(formData.preco),
      estoque: parseInt(formData.estoque),
    };
    setProdutos([...produtos, novoProduto]);
    setModalAberto(false);
    setFormData({ codigo: '', nome: '', categoria: '', preco: '', estoque: '' });
  };

  const produtosFiltrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.codigo.includes(busca) ||
    p.categoria.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Cadastro de Produtos</h1>
          <p className="text-gray-500 mt-1">Gerencie o catálogo de produtos</p>
        </div>
        <button
          onClick={() => setModalAberto(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg"
        >
          <Plus size={20} />
          Novo Produto
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Total de Produtos</p>
          <p className="text-3xl font-bold text-gray-800">{produtos.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Categorias</p>
          <p className="text-3xl font-bold text-blue-600">
            {new Set(produtos.map(p => p.categoria)).size}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Valor Total</p>
          <p className="text-3xl font-bold text-green-600">
            R$ {produtos.reduce((acc, p) => acc + (p.preco * p.estoque), 0).toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Estoque Baixo</p>
          <p className="text-3xl font-bold text-orange-600">
            {produtos.filter(p => p.estoque < 20).length}
          </p>
        </div>
      </div>

      {/* Busca e Lista */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome, código ou categoria..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Código</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Nome</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Categoria</th>
                <th className="text-right py-3 px-4 text-gray-700 font-medium">Preço</th>
                <th className="text-right py-3 px-4 text-gray-700 font-medium">Estoque</th>
                <th className="text-right py-3 px-4 text-gray-700 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtosFiltrados.map((produto) => (
                <tr key={produto.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                      {produto.codigo}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Package className="text-green-600" size={20} />
                      </div>
                      <span className="font-medium text-gray-800">{produto.nome}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {produto.categoria}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right font-medium text-green-600">
                    R$ {produto.preco.toFixed(2)}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      produto.estoque < 20
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {produto.estoque} un
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Novo Produto</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Código</label>
                <input
                  type="text"
                  value={formData.codigo}
                  onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Nome do Produto</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Categoria</label>
                <input
                  type="text"
                  value={formData.categoria}
                  onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Preço (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.preco}
                    onChange={(e) => setFormData({ ...formData, preco: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Estoque</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.estoque}
                    onChange={(e) => setFormData({ ...formData, estoque: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalAberto(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg"
                >
                  Cadastrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
