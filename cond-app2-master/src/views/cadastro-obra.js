import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroObra() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/obras`;

  const [id, setId] = useState('');
  const [descricao, setDescricao] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [idPrestadorServico, setIdPrestadorServico] = useState(0);
  const [idRequisicaoObra, setIdRequisicaoObra] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setDescricao('');
      setDataInicio('');
      setDataFim('');
      setIdPrestadorServico(0);
      setIdRequisicaoObra(0);
    } else {
      setId(dados.id);
      setDescricao(dados.descricao);
      setDataInicio(dados.dataInicio);
      setDataFim(dados.dataFim);
      setIdPrestadorServico(dados.idPrestadorServico);
      setIdRequisicaoObra(dados.idRequisicaoObra);
    }
  }

  async function salvar() {
    let data = { id, descricao, dataInicio, dataFim, idPrestadorServico, idRequisicaoObra };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Obra ${descricao} cadastrada com sucesso!`);
          navigate(`/listagem-obras`);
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
          mensagemSucesso(`Obra ${descricao} alterada com sucesso!`);
          navigate(`/listagem-obras`);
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
    setDescricao(dados.descricao);
    setDataInicio(dados.dataInicio);
    setDataFim(dados.dataFim);
    setIdPrestadorServico(dados.idPrestadorServico);
    setIdRequisicaoObra(dados.idRequisicaoObra);
  }
  }
  
  const [dadosPrestadoresServico, setDadosPrestadoresServico] = React.useState(null);
  const [dadosRequisicoesObra, setDadosRequisicoesObra] = React.useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/prestadoresServicos`).then((response) => {
      setDadosPrestadoresServico(response.data);
    });
    axios.get(`${BASE_URL}/requisicoesObras`).then((response) => {
      setDadosRequisicoesObra(response.data);
    });
  }, []);

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  if (!dadosPrestadoresServico) return null;
  if (!dadosRequisicoesObra) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Obra'>
        <div className='row'>
          <div className='col-lg-12'>
            <div className='bs-component'>
              <FormGroup label='Descrição: *' htmlFor='inputDescricao'>
                <input
                  type='text'
                  id='inputDescricao'
                  value={descricao}
                  className='form-control'
                  name='descricao'
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Data de início: *' htmlFor='inputDataInicio'>
                <input
                  type='text'
                  id='inputDataInicio'
                  value={dataInicio}
                  className='form-control'
                  name='dataInicio'
                  onChange={(e) => setDataInicio(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Data de Fim: *' htmlFor='inputDataFim'>
                <input
                  type='text'
                  id='inputDataFim'
                  value={dataFim}
                  className='form-control'
                  name='dataFim'
                  onChange={(e) => setDataFim(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Prestador de Serviço: *' htmlFor='selectPrestadorServico'>
                <select
                  className='form-select'
                  id='selectPrestadorServico'
                  name='idPrestadorServico'
                  value={idPrestadorServico}
                  onChange={(e) => setIdPrestadorServico(e.target.value)}
                >
                  <option key='0' value='0'>
                    {' '}
                  </option>
                  {dadosPrestadoresServico.map((dado) => (
                    <option key={dado.id} value={dado.id}>
                      {dado.nome}
                    </option>
                  ))}
                </select>
              </FormGroup>
              <FormGroup label='Requisição de Obra: *' htmlFor='selectRequisicaoObra'>
                <select
                  className='form-select'
                  id='selectRequisicaoObra'
                  name='idRequisicaoObra'
                  value={idRequisicaoObra}
                  onChange={(e) => setIdRequisicaoObra(e.target.value)}
                >
                  <option key='0' value='0'>
                    {' '}
                  </option>
                  {dadosRequisicoesObra.map((dado) => (
                    <option key={dado.id} value={dado.id}>
                      {dado.id} - {dado.data}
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

export default CadastroObra;