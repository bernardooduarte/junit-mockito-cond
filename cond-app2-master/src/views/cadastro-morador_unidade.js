import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroMoradorUnidade() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/moradoresUnidades`;

  const [id, setId] = useState('');
  const [idMorador, setIdMorador] = useState(0);
  const [idUnidade, setIdUnidade] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setIdMorador(0);
      setIdUnidade(0);
    } else {
      setId(dados.id);
      setIdMorador(dados.idMorador);
      setIdUnidade(dados.idUnidade);
    }
  }

  async function salvar() {
    let data = { id, idMorador, idUnidade };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Associação ${idMorador} / ${idUnidade} cadastrada com sucesso!`);
          navigate(`/listagem-moradores-unidades`);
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
          mensagemSucesso(`Associação ${idMorador} / ${idUnidade} alterada com sucesso!`);
          navigate(`/listagem-moradores-unidades`);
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
    setIdMorador(dados.idMorador);
    setIdUnidade(dados.idUnidade);
  }
}

  const [dadosMoradores, setDadosMoradores] = React.useState(null);
  const [dadosUnidades, setDadosUnidades] = React.useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/moradores`).then((response) => {
      setDadosMoradores(response.data);
    });
    axios.get(`${BASE_URL}/unidades`).then((response) => {
      setDadosUnidades(response.data);
    });
  }, []);

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  if (!dadosMoradores) return null;
  if (!dadosUnidades) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Morador'>
        <div className='row'>
          <div className='col-lg-12'>
            <div className='bs-component'>
              <FormGroup label='Morador: *' htmlFor='selectMorador'>
                <select
                  className='form-select'
                  id='selectMorador'
                  name='idMorador'
                  value={idMorador}
                  onChange={(e) => setIdMorador(e.target.value)}
                >
                  <option key='0' value='0'>
                    {' '}
                  </option>
                  {dadosMoradores.map((dado) => (
                    <option key={dado.id} value={dado.id}>
                      {dado.nome}
                    </option>
                  ))}
                </select>
              </FormGroup>
              <FormGroup label='Unidade: *' htmlFor='selectUnidade'>
                <select
                  className='form-select'
                  id='selectUnidade'
                  name='idUnidade'
                  value={idUnidade}
                  onChange={(e) => setIdUnidade(e.target.value)}
                >
                  <option key='0' value='0'>
                    {' '}
                  </option>
                  {dadosUnidades.map((dado) => (
                    <option key={dado.id} value={dado.id}>
                      {dado.numero}
                    </option>
                  ))}
                </select>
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

export default CadastroMoradorUnidade;