import React from 'react';

import Card from '../components/card';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

import '../custom.css';

import { useNavigate } from 'react-router-dom';

import Stack from '@mui/material/Stack';
import { IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

const baseURL = `${BASE_URL}/condominios`;

function ListagemCondominios() {
    const navigate = useNavigate();

    const cadastrar = () => {
        navigate(`/cadastro-condominio`);
    };

    const editar = (id) => {
        navigate(`/cadastro-condominio/${id}`);
    };

    const [dados, setDados] = React.useState(null);

    async function excluir(id) {
    let data = JSON.stringify({ id });
    let url = `${baseURL}/${id}`;
    console.log(url);
    await axios
      .delete(url, data, {
        headers: { 'Content-Type': 'application/json' },
      })
      .then(function (response) {
        mensagemSucesso(`Condominio excluído com sucesso!`);
        setDados(
          dados.filter((dado) => {
            return dado.id !== id;
          })
        );
      })
      .catch(function (error) {
        mensagemErro(`Erro ao excluir o condominio`);
      });
  }

  React.useEffect(() => {
    axios.get(baseURL).then((response) => {
      setDados(response.data);
    });
  }, []);

  if (!dados) return null;


    return (
        <div className='container'>
            <Card title='Listagem de Condomínios'>
                 <div className='row'>
                    <div className='col-lg-12'>
                        <div className='bs-component'>
                        <button
                            type='button'
                            className='btn btn-warning'
                            onClick={() => cadastrar()}
                            >
                                Novo Condomínio
                            </button>
                            <table className='table table-hover'>
                                <thead>
                                    <tr>
                                        <th scope='col'>Nome</th>
                                        <th scope='col'>Tipo de condominio</th>
                                        <th scope='col'>Quantidade de Portarias</th>
                                        <th scope='col'>Quantidade de Unidades</th>
                                        <th scope='col'>Quantidade de Blocos</th>
                                        <th scope='col'>Exige Identificação</th>
                                        <th scope='col'>Cidade</th>
                                        <th scope='col'>UF</th>
                                        <th scope='col'>Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {dados.map((dado) => (
                                        <tr key={dado.id}>
                                            <td>{dado.nome}</td>
                                            <td>{dado.tipoCondominio}</td>
                                            <td>{dado.quantidadePortarias}</td>
                                            <td>{dado.quantidadeUnidades}</td>
                                            <td>{dado.quantidadeBlocos}</td>
                                            <td>{dado.exigeIdentificacao}</td>
                                            <td>{dado.cidade}</td>
                                            <td>{dado.uf}</td>
                                            <td>
                                                <Stack spacing={1} padding={0} direction='row'>
                                                    <IconButton
                                                        aria-label='edit'
                                                        onClick={() => editar(dado.id)}
                                                    >
                                                        <EditIcon />
                                                    </IconButton>
                                                    <IconButton
                                                        aria-label='delete'
                                                        onClick={() => excluir(dado.id)}
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </Stack>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}

export default ListagemCondominios;