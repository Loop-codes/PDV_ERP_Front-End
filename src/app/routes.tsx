import { createBrowserRouter, Navigate } from "react-router";
import { RootLayout } from "./components/layouts/RootLayout";
import { Login } from "./components/pages/Login";
import { Dashboard } from "./components/pages/Dashboard";
import { FrenteCaixa } from "./components/pages/FrenteCaixa";
import { AbrirFecharCaixa } from "./components/pages/AbrirFecharCaixa";
import { RelatorioCaixa } from "./components/pages/RelatorioCaixa";
import { GestaoUsuarios } from "./components/pages/GestaoUsuarios";
import { CadastroProdutos } from "./components/pages/CadastroProdutos";
import { ControleEstoque } from "./components/pages/ControleEstoque";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", Component: Dashboard },
      { path: "frente-caixa", Component: FrenteCaixa },
      { path: "abrir-fechar-caixa", Component: AbrirFecharCaixa },
      { path: "relatorio-caixa", Component: RelatorioCaixa },
      { path: "usuarios", Component: GestaoUsuarios },
      { path: "produtos", Component: CadastroProdutos },
      { path: "estoque", Component: ControleEstoque },
    ],
  },
]);
