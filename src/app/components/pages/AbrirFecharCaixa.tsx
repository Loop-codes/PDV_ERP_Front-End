import { useState } from "react";
import { DollarSign, Lock, Unlock } from "lucide-react";

export function AbrirFecharCaixa() {
  const [caixaAberto, setCaixaAberto] = useState(false);
  const [valorInicial, setValorInicial] = useState("");
  const [valorFinal, setValorFinal] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const handleAbrirCaixa = (e: React.FormEvent) => {
    e.preventDefault();
    setCaixaAberto(true);
    alert(`Caixa aberto com valor inicial de R$ ${parseFloat(valorInicial).toFixed(2)}`);
  };

  const handleFecharCaixa = (e: React.FormEvent) => {
    e.preventDefault();
    const inicial = parseFloat(valorInicial);
    const final = parseFloat(valorFinal);
    const diferenca = final - inicial;

    alert(
      `Caixa fechado!\nValor Inicial: R$ ${inicial.toFixed(2)}\nValor Final: R$ ${final.toFixed(2)}\nDiferença: R$ ${diferenca.toFixed(2)}`
    );

    setCaixaAberto(false);
    setValorInicial("");
    setValorFinal("");
    setObservacoes("");
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Abertura e Fechamento de Caixa</h1>
        <p className="text-gray-500 mt-1">Gerencie a abertura e fechamento do caixa</p>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Status do Caixa */}
        <div className={`mb-8 p-6 rounded-xl border-2 ${caixaAberto ? 'bg-green-50 border-green-500' : 'bg-gray-50 border-gray-300'}`}>
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${caixaAberto ? 'bg-green-500' : 'bg-gray-400'}`}>
              {caixaAberto ? <Unlock className="text-white" size={32} /> : <Lock className="text-white" size={32} />}
            </div>
            <div>
              <p className="text-lg font-bold text-gray-800">
                Status: {caixaAberto ? 'Caixa Aberto' : 'Caixa Fechado'}
              </p>
              <p className="text-gray-600">
                {caixaAberto ? 'O caixa está operando normalmente' : 'Abra o caixa para começar as operações'}
              </p>
            </div>
          </div>
        </div>

        {/* Formulário de Abertura */}
        {!caixaAberto && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <DollarSign className="text-white" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Abertura de Caixa</h2>
            </div>

            <form onSubmit={handleAbrirCaixa} className="space-y-6">
              <div>
                <label htmlFor="valorInicial" className="block text-sm text-gray-700 mb-2">
                  Valor Inicial em Caixa (R$)
                </label>
                <input
                  id="valorInicial"
                  type="number"
                  step="0.01"
                  min="0"
                  value={valorInicial}
                  onChange={(e) => setValorInicial(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label htmlFor="obsAbertura" className="block text-sm text-gray-700 mb-2">
                  Observações (opcional)
                </label>
                <textarea
                  id="obsAbertura"
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows={3}
                  placeholder="Adicione observações sobre a abertura do caixa..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg font-bold"
              >
                Abrir Caixa
              </button>
            </form>
          </div>
        )}

        {/* Formulário de Fechamento */}
        {caixaAberto && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <Lock className="text-white" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Fechamento de Caixa</h2>
            </div>

            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>Valor Inicial:</strong> R$ {parseFloat(valorInicial).toFixed(2)}
              </p>
            </div>

            <form onSubmit={handleFecharCaixa} className="space-y-6">
              <div>
                <label htmlFor="valorFinal" className="block text-sm text-gray-700 mb-2">
                  Valor Final em Caixa (R$)
                </label>
                <input
                  id="valorFinal"
                  type="number"
                  step="0.01"
                  min="0"
                  value={valorFinal}
                  onChange={(e) => setValorFinal(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="0.00"
                  required
                />
              </div>

              {valorFinal && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Diferença:</strong> R$ {(parseFloat(valorFinal) - parseFloat(valorInicial)).toFixed(2)}
                  </p>
                </div>
              )}

              <div>
                <label htmlFor="obsFechamento" className="block text-sm text-gray-700 mb-2">
                  Observações (opcional)
                </label>
                <textarea
                  id="obsFechamento"
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={3}
                  placeholder="Adicione observações sobre o fechamento do caixa..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg font-bold"
              >
                Fechar Caixa
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
