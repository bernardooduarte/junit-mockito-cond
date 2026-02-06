import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroBloco() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/blocos`;

  const [id, setId] = useState('');
  const [idCondominio, setIdCondominio] = useState(0);
  const [logradouro, setLogradouro] = useState('');
  const [nome, setNome] = useState('');

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setLogradouro('');
      setNome('');
      setIdCondominio(0);
    } else {
      setId(dados.id);
      setLogradouro(dados.logradouro);
      setNome(dados.nome);
      setIdCondominio(dados.idCondominio);
    }
  }

  async function salvar() {
    let data = { id, logradouro, nome, idCondominio };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Bloco ${nome} cadastrado com sucesso!`);
          navigate(`/listagem-blocos`);
        })
        .catch(function (error) {
          mensagemErro(error.response.data);
        });
    } else {
      await axios
        .put(`${baseURL}/${idParam}`, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Bloco ${nome} alterado com sucesso!`);
          navigate(`/listagem-blocos`);
        })
        .catch(function (error) {
          mensagemErro(error.response.data);
        });
    }
  }

  async function buscar() {
    if(idParam != null){
    await axios.get(`${baseURL}/${idParam}`).then((response) => {
      setDados(response.data);
    });
    setId(dados.id);
    setLogradouro(dados.logradouro);
    setNome(dados.nome);
    setIdCondominio(dados.idCondominio);
  }
}

  const [dadosCondominios, setDadosCondominios] = React.useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/condominios`).then((response) => {
      setDadosCondominios(response.data);
    });
  }, []);

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  if (!dadosCondominios) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Bloco'>
        <div className='row'>
          <div className='col-lg-12'>
            <div className='bs-component'>
              <FormGroup label='Condomínio: *' htmlFor='selectCondominio'>
                <select
                  className='form-select'
                  id='selectCondominio'
                  name='idCondominio'
                  value={idCondominio}
                  onChange={(e) => setIdCondominio(e.target.value)}
                >
                  <option key='0' value='0'>
                    {' '}
                  </option>
                  {dadosCondominios.map((dado) => (
                    <option key={dado.id} value={dado.id}>
                      {dado.nome}
                    </option>
                  ))}
                </select>
              </FormGroup>
              <FormGroup label='Nome: *' htmlFor='inputNome'>
                <input
                  type='text'
                  id='inputNome'
                  value={nome}
                  className='form-control'
                  name='nome'
                  onChange={(e) => setNome(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Logradouro: *' htmlFor='inputLogradouro'>
                <input
                  type='text'
                  id='inputLogradouro'
                  value={logradouro}
                  className='form-control'
                  name='logradouro'
                  onChange={(e) => setLogradouro(e.target.value)}
                />
              </FormGroup>
              <Stack spacing={1} padding={1} direction='row'>
                <button
                  onClick={salvar}
                  type='button'
                  className='btn btn-success'
                >
                  Salvar
                </button>
                <button
                  onClick={inicializar}
                  type='button'
                  className='btn btn-danger'
                >
                  Cancelar
                </button>
              </Stack>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default CadastroBloco;