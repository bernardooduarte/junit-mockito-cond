import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroVeiculo() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/veiculos`;

  const [id, setId] = useState('');
  const [placa, setPlaca] = useState('');
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [cor, setCor] = useState('');
  const [tipoVeiculo, setTipoVeiculo] = useState('');
  const [idMoradorUnidade, setIdMoradorUnidade] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setPlaca('');
      setMarca('');
      setModelo('');
      setCor('');
      setTipoVeiculo('');
      setIdMoradorUnidade(0);
    } else {
      setId(dados.id);
      setPlaca(dados.placa);
      setMarca(dados.marca);
      setModelo(dados.modelo);
      setCor(dados.cor);
      setTipoVeiculo(dados.tipoVeiculo);
      setIdMoradorUnidade(dados.idMoradorUnidade);
    }
  }

  async function salvar() {
    let data = { id, placa, marca, modelo, cor, tipoVeiculo, idMoradorUnidade };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Veículo ${placa} cadastrado com sucesso!`);
          navigate(`/listagem-veiculos`);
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
          mensagemSucesso(`Veículo ${placa} alterado com sucesso!`);
          navigate(`/listagem-veiculos`);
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
    setPlaca(dados.placa);
    setMarca(dados.marca);
    setModelo(dados.modelo);
    setCor(dados.cor);
    setTipoVeiculo(dados.tipoVeiculo);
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
      <Card title='Cadastro de Veículo'>
        <div className='row'>
          <div className='col-lg-12'>
            <div className='bs-component'>
              <FormGroup label='Placa: *' htmlFor='inputPlaca'>
                <input
                  type='text'
                  id='inputPlaca'
                  value={placa}
                  className='form-control'
                  name='placa'
                  onChange={(e) => setPlaca(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Marca: *' htmlFor='inputMarca'>
                <input
                  type='text'
                  id='inputMarca'
                  value={marca}
                  className='form-control'
                  name='marca'
                  onChange={(e) => setMarca(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Modelo: *' htmlFor='inputModelo'>
                <input
                  type='text'
                  maxLength='11'
                  id='inputModelo'
                  value={modelo}
                  className='form-control'
                  name='modelo'
                  onChange={(e) => setModelo(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Cor: *' htmlFor='inputCor'>
                <input
                  type='text'
                  id='inputCor'
                  value={cor}
                  className='form-control'
                  name='cor'
                  onChange={(e) => setCor(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Tipo do Veículo: *' htmlFor='inputTipoVeiculo'>
                <select
                  className='form-select'
                  id='selectTipoVeiculo'
                  name='tipoVeiculo'
                  value={tipoVeiculo}
                  onChange={(e) => setTipoVeiculo(e.target.value)}
                >
                  <option value=''>Selecione</option>
                  <option value='Carro'>Carro</option>
                  <option value='Moto'>Moto</option>
                  <option value='Moto'>Outro</option>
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

export default CadastroVeiculo;