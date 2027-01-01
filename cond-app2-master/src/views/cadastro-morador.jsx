import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroMorador() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/moradores`;

  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [celularPessoal, setCelularPessoal] = useState('');
  const [celularComercial, setCelularComercial] = useState('');
  const [email, setEmail] = useState('');
  const [statusProprietario, setStatusProprietario] = useState('');

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setNome('');
      setCpf('');
      setCelularPessoal('');
      setCelularComercial('');
      setEmail('');
      setStatusProprietario('Não');
    } else {
      setId(dados.id);
      setNome(dados.nome);
      setCpf(dados.cpf);
      setCelularPessoal(dados.celularPessoal);
      setCelularComercial(dados.celularComercial);
      setEmail(dados.email);
      setStatusProprietario(dados.statusProprietario);
    }
  }

  async function salvar() {
    let data = { id, nome, cpf, email, celularPessoal, celularComercial, statusProprietario };
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Morador ${nome} cadastrado com sucesso!`);
          navigate(`/listagem-moradores`);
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
          mensagemSucesso(`Morador ${nome} alterado com sucesso!`);
          navigate(`/listagem-moradores`);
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
    setCpf(dados.cpf);
    setCelularPessoal(dados.celularPessoal);
    setCelularComercial(dados.celularComercial);
    setEmail(dados.email);
    setStatusProprietario(dados.statusProprietario);
  }
}

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Morador'>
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
              <FormGroup label='CPF: *' htmlFor='inputCpf'>
                <input
                  type='text'
                  maxLength='11'
                  id='inputCpf'
                  value={cpf}
                  name='cpf'
                  onChange={(e) => setCpf(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Celular Pessoal: *' htmlFor='inputCelularPessoal'>
                <input
                  type='text'
                  maxLength='11'
                  id='inputCelularPessoal'
                  value={celularPessoal}
                  name='celularPessoal'
                  onChange={(e) => setCelularPessoal(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Celular Comercial: *' htmlFor='inputCelularComercial'>
                <input
                  type='text'
                  maxLength='11'
                  id='inputCelularComercial'
                  value={celularComercial}
                  name='celularComercial'
                  onChange={(e) => setCelularComercial(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Email: *' htmlFor='inputEmail'>
                <input
                  type='email'
                  id='inputEmail'
                  value={email}
                  className='form-control'
                  name='email'
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Proprietário: *' htmlFor='selectStatusProprietario'>
                <select
                  className='form-select'
                  id='selectStatusProprietario'
                  name='statusProprietario'
                  value={statusProprietario}
                  onChange={(e) => setStatusProprietario(e.target.value)}
                >
                  <option value=''>Selecione</option>
                  <option value='Sim'>Sim</option>
                  <option value='Não'>Não</option>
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

export default CadastroMorador;