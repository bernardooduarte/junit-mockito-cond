import ListagemCondominios from './views/listagem-condominios';
import ListagemBlocos from './views/listagem-blocos';
import ListagemUnidades from './views/listagem-unidades';
import ListagemMoradores from './views/listagem-moradores';
import ListagemVeiculos from './views/listagem-veiculos';
import ListagemPrestadoresServico from './views/listagem-prestadores_servico';
import ListagemEncomendas from './views/listagem-encomendas';
import ListagemAreasComum from './views/listagem-areas_comum';
import ListagemRequisicoesObra from './views/listagem-requisicoes_obra';
import ListagemObras from './views/listagem-obras';
import ListagemPorteiros from './views/listagem-porteiros';
import ListagemMoradoresUnidades from './views/listagem-moradores-unidades';
import ListagemReservas from './views/listagem-reservas';
import ListagemUsuarios from './views/listagem-usuarios';
import CadastroCondominio from './views/cadastro-condominio';
import CadastroBloco from './views/cadastro-bloco';
import CadastroUnidade from './views/cadastro-unidade';
import CadastroMorador from './views/cadastro-morador';
import CadastroVeiculo from './views/cadastro-veiculo';
import CadastroPrestadorServico from './views/cadastro-prestador_servico';
import CadastroEncomenda from './views/cadastro-encomenda';
import CadastroAreaComum from './views/cadastro-area_comum';
import CadastroRequisicaoObra from './views/cadastro-requisicao_obra';
import CadastroObra from './views/cadastro-obra';
import CadastroPorteiro from './views/cadastro-porteiro';
import CadastroMoradorUnidade from './views/cadastro-morador_unidade';
import CadastroReserva from './views/cadastro-reserva';
import CadastroUsuario from './views/cadastro-usuario';
import Login from './views/login';

import { Route, Routes, BrowserRouter } from 'react-router-dom';

function Rotas(props) {
    return (
        <BrowserRouter>
                <Routes>
                    <Route path='/login' element={<Login />} />
                <Route
                path='/cadastro-usuarios/:idParam?'
                element={<CadastroUsuario />}
                />
                <Route
                    path='/cadastro-condominio/:idParam?'
                    element={<CadastroCondominio />}
                />
                <Route
                    path='/cadastro-bloco/:idParam?'
                    element={<CadastroBloco />}
                />
                <Route
                    path='/cadastro-unidade/:idParam?'
                    element={<CadastroUnidade />}
                />
                <Route
                    path='/cadastro-morador/:idParam?'
                    element={<CadastroMorador />}
                />
                <Route
                    path='/cadastro-veiculo/:idParam?'
                    element={<CadastroVeiculo />}
                />
                <Route
                    path='/cadastro-prestador_servico/:idParam?'
                    element={<CadastroPrestadorServico />}
                />
                <Route
                    path='/cadastro-encomenda/:idParam?'
                    element={<CadastroEncomenda />}
                />
                <Route
                    path='/cadastro-area_comum/:idParam?'
                    element={<CadastroAreaComum />}
                />
                <Route
                    path='/cadastro-requisicao_obra/:idParam?'
                    element={<CadastroRequisicaoObra />}
                />
                <Route
                    path='/cadastro-obra/:idParam?'
                    element={<CadastroObra />}
                />
                <Route path='/cadastro-porteiro/:idParam?'
                    element={<CadastroPorteiro />}
                />
                <Route path='/cadastro-morador_unidade/:idParam?'
                    element={<CadastroMoradorUnidade />}
                />
                <Route path='/cadastro-reserva/:idParam?'
                    element={<CadastroReserva />}
                />
                <Route path='/listagem-usuarios' element={<ListagemUsuarios />} 
                />
                <Route path='/listagem-condominios' element={<ListagemCondominios />}
                />
                <Route path='/listagem-blocos' element={<ListagemBlocos />}
                />
                <Route path='/listagem-unidades' element={<ListagemUnidades />}
                />
                <Route path='/listagem-moradores' element={<ListagemMoradores />}
                />
                <Route path='/listagem-veiculos' element={<ListagemVeiculos />}
                />
                <Route path='/listagem-prestadores_servico' element={<ListagemPrestadoresServico />}
                />
                <Route path='/listagem-encomendas' element={<ListagemEncomendas />}
                />
                <Route path='/listagem-areas_comum' element={<ListagemAreasComum />}
                />
                <Route path='/listagem-requisicoes_obra' element={<ListagemRequisicoesObra />}
                />
                <Route path='/listagem-obras' element={<ListagemObras />}
                />
                <Route path='/listagem-porteiros' element={<ListagemPorteiros />}
                />
                <Route path='/listagem-moradores-unidades' element={<ListagemMoradoresUnidades />}
                 />
                <Route path='/listagem-reservas' element={<ListagemReservas />} 
                />
            </Routes>
        </BrowserRouter>
    );
}

export default Rotas;