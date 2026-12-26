import { Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import PlaceholderPage from './pages/PlaceholderPage';
import { ROUTES } from './utils/constants';

// Para criar uma nova tela: crie o arquivo em src/pages e adicione uma <Route> abaixo.
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.home} element={<Home />} />
        <Route path={ROUTES.catalog} element={<PlaceholderPage title="Catálogo" description="A página de catálogo, com busca e filtros por categoria, será desenvolvida em seguida." />} />
        <Route path={ROUTES.product()} element={<PlaceholderPage title="Detalhes do produto" />} />
        <Route path={ROUTES.login} element={<PlaceholderPage title="Acessar conta" description="Login, cadastro e recuperação de senha serão desenvolvidos em seguida." />} />
        <Route path={ROUTES.account} element={<PlaceholderPage title="Minha conta" />} />
        <Route path={ROUTES.files} element={<PlaceholderPage title="Meus Arquivos" description="Os arquivos adquiridos aparecerão aqui." />} />
        <Route path={ROUTES.cart} element={<PlaceholderPage title="Carrinho" description="O carrinho e o checkout serão desenvolvidos em seguida." />} />
        <Route path="*" element={<PlaceholderPage title="Página não encontrada" description="O endereço acessado não existe." />} />
      </Route>
    </Routes>
  );
}
