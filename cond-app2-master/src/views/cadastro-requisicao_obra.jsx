import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroRequisicaoObra() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/requisicoesObras`;

  const [id, setId] = useState('');
  const [data, setData] = useState('');
  const [status, setStatus] = useState('');
  const [idMoradorUnidade, setIdMoradorUnidade] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setData('');
      setStatus('');
      setIdMoradorUnidade(0);
    } else {
      setId(dados.id);
      setData(dados.data);
      setStatus(dados.status);
      setIdMoradorUnidade(dados.idMoradorUnidade);
    }
  }

  async function salvar() {
    let data = { id, data, status, idMoradorUnidade };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Requisição de Obra cadastrada com sucesso!`);
          navigate(`/listagem-requisicoes-obra`);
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
          mensagemSucesso(`Requisição de Obra ${id} alterada com sucesso!`);
          navigate(`/listagem-requisicoes-obra`);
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
    setData(dados.data);
    setStatus(dados.status);
    setIdMoradorUnidade(dados.idMoradorUnidade);
  }
}

  const [dadosMoradoresUnidades, setDadosMoradoresUnidades] = React.useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/moradoresUnidades`).then((response) => {
      setDadosMoradoresUnidades(response.data);
    });
  }, []);

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  if (!dadosMoradoresUnidades) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Requisição de Obra'>
        <div className='row'>
          <div className='col-lg-12'>
            <div className='bs-component'>
              <FormGroup label='Data: *' htmlFor='inputData'>
                <input
                  type='text'
                  id='inputData'
                  value={data}
                  className='form-control'
                  name='data'
                  onChange={(e) => setData(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Status: *' htmlFor='selectStatus'>
                <select
                  type='text'
                  id='selectStatus'
                  value={status}
                  className='form-select'
                  name='status'
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value=''>Selecione o status</option>
                  <option value='PENDENTE'>Pendente</option>
                  <option value='EM_ANDAMENTO'>Em Andamento</option>
                  <option value='CONCLUIDO'>Concluído</option>
                </select>
              </FormGroup>
              <FormGroup label='Associação Morador/Unidade: *' htmlFor='selectMoradorUnidade'>
                <select
                  id='selectMoradorUnidade'
                  value={idMoradorUnidade}
                  className='form-select'
                  name='idMoradorUnidade'
                  onChange={(e) => setIdMoradorUnidade(e.target.value)}
                >
                  <option value=''>Selecione o morador/unidade</option>
                  {dadosMoradoresUnidades.map((dado) => (
                    <option key={dado.id} value={dado.id}>
                      {dado.id} 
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

export default CadastroRequisicaoObra;