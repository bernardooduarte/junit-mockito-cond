import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroPrestadorServico() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/prestadoresServicos`;

  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [celularComercial, setCelularComercial] = useState('');
  const [email, setEmail] = useState('');
  const [idCondominio, setIdCondominio] = useState(0);
  const [idUnidade, setIdUnidade] = useState(0);

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setNome('');
      setCpf('');
      setEmpresa('');
      setCelularComercial('');
      setEmail('');
      setIdCondominio(0);
      setIdUnidade(0);
    } else {
      setId(dados.id);
      setId(dados.id);
      setNome(dados.nome);
      setCpf(dados.cpf);
      setEmpresa(dados.empresa);
      setCelularComercial(dados.celularComercial);
      setEmail(dados.email);
      setIdCondominio(dados.idCondominio);
      setIdUnidade(dados.idUnidade);
    }
  }

  async function salvar() {
    let data = { id, idUnidade, nome, cpf , celularComercial, empresa, email, idCondominio};
    data = JSON.stringify(data);
    if (idParam == null) {
      await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Prestador de Serviço ${nome} cadastrado com sucesso!`);
          navigate(`/listagem-prestadores_servico`);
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
          mensagemSucesso(`Prestador de Serviço ${nome} alterado com sucesso!`);
          navigate(`/listagem-prestadores_servico`);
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
    setIdUnidade(dados.idUnidade);
    setNome(dados.nome);
    setCpf(dados.cpf);
    setEmpresa(dados.empresa);
    setCelularComercial(dados.celularComercial);
    setEmail(dados.email);
    setIdCondominio(dados.idCondominio);
  }
  }
  const [dadosCondominios, setDadosCondominios] = React.useState(null);

  const [dadosUnidades, setDadosUnidades] = React.useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/condominios`).then((response) => {
      setDadosCondominios(response.data);
    });
    axios.get(`${BASE_URL}/unidades`).then((response) => {
      setDadosUnidades(response.data);
    });
  }, []);

  useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  if (!dadosCondominios) return null;
  if (!dadosUnidades) return null;

  return (
    <div className='container'>
      <Card title='Cadastro de Prestador de Serviço'>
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
               <FormGroup label='Cpf: *' htmlFor='inputCpf'>
                <input
                  type='text'
                  id='inputCpf'
                  value={cpf}
                  className='form-control'
                  name='cpf'
                  onChange={(e) => setCpf(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Empresa: *' htmlFor='inputEmpresa'>
                <input
                  type='text'
                  id='inputEmpresa'
                  value={empresa}
                  className='form-control'
                  name='empresa'
                  onChange={(e) => setEmpresa(e.target.value)}
                />
              </FormGroup>
               <FormGroup label='Celular Comercial: *' htmlFor='inputCelularComercial'>
                <input
                  type='text'
                  id='inputCelularComercial'
                  value={celularComercial}
                  className='form-control'
                  name='celularComercial'
                  onChange={(e) => setCelularComercial(e.target.value)}
                />
              </FormGroup>
               <FormGroup label='Email: *' htmlFor='inputEmail'>
                <input
                  type='text'
                  id='inputEmail'
                  value={email}
                  className='form-control'
                  name='email'
                  onChange={(e) => setEmail(e.target.value)}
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

export default CadastroPrestadorServico;