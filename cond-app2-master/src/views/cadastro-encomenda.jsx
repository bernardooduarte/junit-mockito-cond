import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroEncomenda() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/encomendas`;

  const [id, setId] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');
  const [idPorteiro, setIdPorteiro] = useState(0);
  const [idMoradorUnidade, setIdMoradorUnidade] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setData('');
      setHora('');
      setIdPorteiro(0);
      setIdMoradorUnidade(0);
    } else {
      setId(dados.id);
      setData(dados.data);
      setHora(dados.hora);
      setIdPorteiro(dados.idPorteiro);
      setIdMoradorUnidade(dados.idMoradorUnidade);
    }
  }

async function salvar() {
    let data = { id, data, hora, idPorteiro, idMoradorUnidade };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Encomenda cadastrada com sucesso!`);
          navigate(`/listagem-encomendas`);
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
          mensagemSucesso(`Encomenda alterada com sucesso!`);
          navigate(`/listagem-encomendas`);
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
    setHora(dados.hora);
    setIdPorteiro(dados.idPorteiro);
    setIdMoradorUnidade(dados.idMoradorUnidade);
  }
}

  const [dadosPorteiros, setDadosPorteiros] = React.useState(null);
  const [dadosMoradoresUnidades, setDadosMoradoresUnidades] = React.useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/porteiros`).then((response) => {
      setDadosPorteiros(response.data);
    });
    axios.get(`${BASE_URL}/moradoresUnidades`).then((response) => {
      setDadosMoradoresUnidades(response.data);
    });
  }, []);

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  if (!dadosPorteiros) return null;
  if (!dadosMoradoresUnidades) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Encomenda'>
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
              <FormGroup label='Hora: *' htmlFor='inputHora'>
                <input
                  type='text'
                  id='inputHora'
                  value={hora}
                  className='form-control'
                  name='hora'
                  onChange={(e) => setHora(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Porteiro: *' htmlFor='selectPorteiro'>
                <select
                  className='form-select'
                  id='selectPorteiro'
                  name='idPorteiro'
                  value={idPorteiro}
                  onChange={(e) => setIdPorteiro(e.target.value)}
                >
                  <option key='0' value='0'>
                    {' '}
                  </option>
                  {dadosPorteiros.map((dado) => (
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

export default CadastroEncomenda;
