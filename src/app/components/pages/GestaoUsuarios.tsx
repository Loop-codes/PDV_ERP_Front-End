import { useState } from "react";
import { UserPlus, Search, Edit2, Trash2, Shield, User } from "lucide-react";

interface Usuario {
  id: string;
  nome: string;
  email: string;
  tipo: 'admin' | 'operador';
  status: 'ativo' | 'inativo';
}

export function GestaoUsuarios() {
  const [busca, setBusca] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [usuarios, setUsuarios] = useState<Usuario[]>([
    { id: '1', nome: 'Administrador', email: 'admin@trimar.com', tipo: 'admin', status: 'ativo' },
    { id: '2', nome: 'João Silva', email: 'joao@trimar.com', tipo: 'operador', status: 'ativo' },
    { id: '3', nome: 'Maria Santos', email: 'maria@trimar.com', tipo: 'operador', status: 'ativo' },
    { id: '4', nome: 'Pedro Costa', email: 'pedro@trimar.com', tipo: 'operador', status: 'inativo' },
  ]);

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    tipo: 'operador' as 'admin' | 'operador',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novoUsuario: Usuario = {
      id: String(usuarios.length + 1),
      nome: formData.nome,
      email: formData.email,
      tipo: formData.tipo,
      status: 'ativo',
    };
    setUsuarios([...usuarios, novoUsuario]);
    setModalAberto(false);
    setFormData({ nome: '', email: '', senha: '', tipo: 'operador' });
  };

  const usuariosFiltrados = usuarios.filter(u =>
    u.nome.toLowerCase().includes(busca.toLowerCase()) ||
    u.email.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestão de Usuários</h1>
          <p className="text-gray-500 mt-1">Gerencie usuários e operadores do sistema</p>
        </div>
        <button
          onClick={() => setModalAberto(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg"
        >
          <UserPlus size={20} />
          Novo Usuário
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Total de Usuários</p>
          <p className="text-3xl font-bold text-gray-800">{usuarios.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Usuários Ativos</p>
          <p className="text-3xl font-bold text-green-600">
            {usuarios.filter(u => u.status === 'ativo').length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-sm mb-1">Administradores</p>
          <p className="text-3xl font-bold text-orange-600">
            {usuarios.filter(u => u.tipo === 'admin').length}
          </p>
        </div>
      </div>

      {/* Busca e Lista */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar por nome ou email..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Nome</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Email</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Tipo</th>
                <th className="text-left py-3 px-4 text-gray-700 font-medium">Status</th>
                <th className="text-right py-3 px-4 text-gray-700 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {usuariosFiltrados.map((usuario) => (
                <tr key={usuario.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        usuario.tipo === 'admin' ? 'bg-orange-100' : 'bg-green-100'
                      }`}>
                        {usuario.tipo === 'admin'
                          ? <Shield className="text-orange-600" size={20} />
                          : <User className="text-green-600" size={20} />
                        }
                      </div>
                      <span className="font-medium text-gray-800">{usuario.nome}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{usuario.email}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      usuario.tipo === 'admin'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {usuario.tipo === 'admin' ? 'Administrador' : 'Operador'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      usuario.status === 'ativo'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {usuario.status === 'ativo' ? 'Ativo' : 'Inativo'}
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
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Novo Usuário</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Nome Completo</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Senha</label>
                <input
                  type="password"
                  value={formData.senha}
                  onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Tipo de Usuário</label>
                <select
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value as 'admin' | 'operador' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="operador">Operador</option>
                  <option value="admin">Administrador</option>
                </select>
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
                  Criar Usuário
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
