import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroReserva() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/reservas`;

  const [id, setId] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFim, setHoraFim] = useState('');
  const [data, setData] = useState('');
  const [idPrestadorServico, setIdPrestadorServico] = useState(0);
  const [idMoradorUnidade, setIdMoradorUnidade] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setHoraInicio('');
      setHoraFim('');
      setData('');
      setIdPrestadorServico(0);
      setIdMoradorUnidade(0);
    } else {
      setId(dados.id);
      setHoraInicio(dados.horaInicio);
      setHoraFim(dados.horaFim);
      setData(dados.data);
      setIdPrestadorServico(dados.idPrestadorServico);
      setIdMoradorUnidade(dados.idMoradorUnidade);
    }
  }


  async function salvar() {
    let data = { id, horaInicio, horaFim, data, idPrestadorServico, idMoradorUnidade };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Reserva cadastrada com sucesso!`);
          navigate(`/listagem-reservas`);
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
          mensagemSucesso(`Reserva ${id} alterada com sucesso!`);
          navigate(`/listagem-reservas`);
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
    setHoraInicio(dados.horaInicio);
    setHoraFim(dados.horaFim);
    setData(dados.data);
    setIdPrestadorServico(dados.idPrestadorServico);
    setIdMoradorUnidade(dados.idMoradorUnidade);
  }
}

  const [dadosPrestadoresServico, setDadosPrestadoresServico] = React.useState(null);
  const [dadosMoradoresUnidades, setDadosMoradoresUnidades] = React.useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/prestadoresServicos`).then((response) => {
      setDadosPrestadoresServico(response.data);
    });
    axios.get(`${BASE_URL}/moradoresUnidades`).then((response) => {
      setDadosMoradoresUnidades(response.data);
    });
  }, []);

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  if (!dadosPrestadoresServico) return null;
  if (!dadosMoradoresUnidades) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Reserva'>
        <div className='row'>
          <div className='col-lg-12'>
            <div className='bs-component'>
              <FormGroup label='Hora Início: *' htmlFor='inputHoraInicio'>
                <input
                  type='text'
                  id='inputHoraInicio'
                  value={horaInicio}
                  className='form-control'
                  name='horaInicio'
                  onChange={(e) => setHoraInicio(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Hora Fim: *' htmlFor='inputHoraFim'>
                <input
                  type='text'
                  id='inputHoraFim'
                  value={horaFim}
                  className='form-control'
                  name='horaFim'
                  onChange={(e) => setHoraFim(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Data: *' htmlFor='inputData'>
                <input
                  type='text'
                  maxLength='10'
                  id='inputData'
                  value={data}
                  className='form-control'
                  name='data'
                  onChange={(e) => setData(e.target.value)}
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
              <FormGroup label='Associação Morador/Unidade: *' htmlFor='selectMoradorUnidade'>
                <select
                  className='form-select'
                  id='selectMoradorUnidade'
                  name='idMoradorUnidade'
                  value={idMoradorUnidade}
                  onChange={(e) => setIdMoradorUnidade(e.target.value)}
                >
                  <option key='0' value='0'>
                    {' '}
                  </option>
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

export default CadastroReserva;