import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroAreasComum() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/areasComuns`;

  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [capacidadeMax, setCapacidadeMax] = useState(0);
  const [horarioUtilizacaoInicio, setHorarioUtilizacaoInicio] = useState('');
  const [horarioUtilizacaoFim, setHorarioUtilizacaoFim] = useState('');
  const [restricoes, setRestricoes] = useState('');
  const [idCondominio, setIdCondominio] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setNome('');
      setDescricao('');
      setCapacidadeMax(0);
      setHorarioUtilizacaoInicio('');
      setHorarioUtilizacaoFim('');
      setRestricoes('');
      setIdCondominio(0);
    } else {
      setId(dados.id);
      setNome(dados.nome);
      setDescricao(dados.descricao);
      setCapacidadeMax(dados.capacidadeMax);
      setHorarioUtilizacaoInicio(dados.horarioUtilizacaoInicio);
      setHorarioUtilizacaoFim(dados.horarioUtilizacaoFim);
      setRestricoes(dados.restricoes);
      setIdCondominio(dados.condominio);
    }
  }

  async function salvar() {
    let data = { id, nome, descricao, capacidadeMax, horarioUtilizacaoInicio, horarioUtilizacaoFim, restricoes, idCondominio };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Área Comum ${descricao} cadastrada com sucesso!`);
          navigate(`/listagem-areas_comum`);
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
          mensagemSucesso(`Área Comum ${descricao} alterada com sucesso!`);
          navigate(`/listagem-areas_comum`);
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
    setNome(dados.nome);
    setDescricao(dados.descricao);
    setCapacidadeMax(dados.capacidadeMax);
    setHorarioUtilizacaoInicio(dados.horarioUtilizacaoInicio);
    setHorarioUtilizacaoFim(dados.horarioUtilizacaoFim);
    setRestricoes(dados.restricoes);
    setIdCondominio(dados.condominio);
  }
}

  const [dadosCondominios, setDadosCondominios] = React.useState([]);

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
      <Card title='Cadastro de Área Comum'>
        <div className='row'>
          <div className='col-lg-12'>
            <div className='bs-component'>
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
              <FormGroup label='Capacidade Máxima: *' htmlFor='inputCapacidadeMax'>
                <input
                  type='text'
                  id='inputCapacidadeMax'
                  value={capacidadeMax}
                  className='form-control'
                  name='capacidadeMax'
                  onChange={(e) => setCapacidadeMax(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Horário de Utilização Início: *' htmlFor='inputHorarioUtilizacaoInicio'>
                <input
                  type='text'
                  maxLength='11'
                  id='inputHorarioUtilizacaoInicio'
                  value={horarioUtilizacaoInicio}
                  className='form-control'
                  name='horarioUtilizacaoInicio'
                  onChange={(e) => setHorarioUtilizacaoInicio(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Horário de Utilização Fim: *' htmlFor='inputHorarioUtilizacaoFim'>
                <input
                  type='text'
                  maxLength='11'
                  id='inputHorarioUtilizacaoFim'
                  value={horarioUtilizacaoFim}
                  className='form-control'
                  name='horarioUtilizacaoFim'
                  onChange={(e) => setHorarioUtilizacaoFim(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Restrições: *' htmlFor='inputRestricoes'>
                <input
                  type='text'
                  id='inputRestricoes'
                  value={restricoes}
                  className='form-control'
                  name='restricoes'
                  onChange={(e) => setRestricoes(e.target.value)}
                />
              </FormGroup>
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

export default CadastroAreasComum;