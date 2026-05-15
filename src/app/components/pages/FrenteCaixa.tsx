import { useState } from "react";
import { Search, Plus, Minus, Trash2, ShoppingCart } from "lucide-react";

interface ItemVenda {
  id: string;
  nome: string;
  preco: number;
  quantidade: number;
}

export function FrenteCaixa() {
  const [itens, setItens] = useState<ItemVenda[]>([]);
  const [busca, setBusca] = useState("");

  const produtosDisponiveis = [
    { id: '1', nome: 'Produto A', preco: 19.90, codigo: '001' },
    { id: '2', nome: 'Produto B', preco: 29.90, codigo: '002' },
    { id: '3', nome: 'Produto C', preco: 15.50, codigo: '003' },
    { id: '4', nome: 'Produto D', preco: 45.00, codigo: '004' },
  ];

  const adicionarItem = (produto: typeof produtosDisponiveis[0]) => {
    const itemExistente = itens.find(item => item.id === produto.id);

    if (itemExistente) {
      setItens(itens.map(item =>
        item.id === produto.id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      ));
    } else {
      setItens([...itens, { ...produto, quantidade: 1 }]);
    }
  };

  const alterarQuantidade = (id: string, delta: number) => {
    setItens(itens.map(item => {
      if (item.id === id) {
        const novaQuantidade = item.quantidade + delta;
        return novaQuantidade > 0 ? { ...item, quantidade: novaQuantidade } : item;
      }
      return item;
    }).filter(item => item.quantidade > 0));
  };

  const removerItem = (id: string) => {
    setItens(itens.filter(item => item.id !== id));
  };

  const total = itens.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

  const finalizarVenda = () => {
    if (itens.length === 0) return;
    alert(`Venda finalizada! Total: R$ ${total.toFixed(2)}`);
    setItens([]);
  };

  return (
    <div className="h-full flex">
      {/* Lista de Produtos */}
      <div className="flex-1 bg-gray-50 p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Frente de Caixa</h1>

        {/* Busca */}
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar produto por nome ou código..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Grid de Produtos */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {produtosDisponiveis
            .filter(p =>
              p.nome.toLowerCase().includes(busca.toLowerCase()) ||
              p.codigo.includes(busca)
            )
            .map((produto) => (
              <button
                key={produto.id}
                onClick={() => adicionarItem(produto)}
                className="bg-white p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition-all text-left"
              >
                <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                  <ShoppingCart className="text-gray-400" size={32} />
                </div>
                <p className="font-medium text-gray-800 truncate">{produto.nome}</p>
                <p className="text-sm text-gray-500 mb-2">Cód: {produto.codigo}</p>
                <p className="text-lg font-bold text-green-600">
                  R$ {produto.preco.toFixed(2)}
                </p>
              </button>
            ))}
        </div>
      </div>

      {/* Carrinho */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Venda Atual</h2>
        </div>

        {/* Itens */}
        <div className="flex-1 overflow-auto p-6 space-y-4">
          {itens.length === 0 ? (
            <div className="text-center text-gray-400 mt-8">
              <ShoppingCart size={48} className="mx-auto mb-2 opacity-50" />
              <p>Nenhum item adicionado</p>
            </div>
          ) : (
            itens.map((item) => (
              <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{item.nome}</p>
                    <p className="text-sm text-gray-500">R$ {item.preco.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => removerItem(item.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => alterarQuantidade(item.id, -1)}
                      className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center font-medium">{item.quantidade}</span>
                    <button
                      onClick={() => alterarQuantidade(item.id, 1)}
                      className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center justify-center"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="font-bold text-gray-800">
                    R$ {(item.preco * item.quantidade).toFixed(2)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Total e Finalizar */}
        <div className="border-t border-gray-200 p-6">
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">R$ {total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-green-600">R$ {total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={finalizarVenda}
            disabled={itens.length === 0}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed font-bold"
          >
            Finalizar Venda
          </button>
        </div>
      </div>
    </div>
  );
}
