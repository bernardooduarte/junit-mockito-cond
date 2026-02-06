import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

 import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroCondominio() {
  const { idParam } = useParams();

  const navigate = useNavigate();

  const baseURL = `${BASE_URL}/condominios`;

  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [tipoCondominio, setTipoCondominio] = useState('');
  const [quantidadePortarias, setQuantidadePortarias] = useState(0);
  const [quantidadeUnidades, setQuantidadeUnidades] = useState(0);
  const [quantidadeBlocos, setQuantidadeBlocos] = useState(0);
  const [exigeIdentificacao, setExigeIdentificacao] = useState('Não');;
  const [chaveAcesso, setChaveAcesso] = useState('');
  const [logradouro, setLogradouro] = useState('');
  const [numero, setNumero] = useState(0);
  const [complemento, setComplemento] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [uf, setUf] = useState('');
  const [cep, setCep] = useState('');

  const [dados, setDados] = React.useState([]);

  function inicializar() {
    if (idParam == null) {
      setId('');
      setNome('');
      setTipoCondominio('');
      setQuantidadePortarias(0);
      setQuantidadeUnidades(0);
      setQuantidadeBlocos(0);
      setExigeIdentificacao('');
      setChaveAcesso('');
      setLogradouro('');
      setNumero(0);
      setComplemento('');
      setBairro('');
      setCidade('');
      setUf('');
      setCep('');
    } else {
      setId(dados.id);
      setNome(dados.nome);
      setTipoCondominio(dados.tipoCondominio);
      setQuantidadePortarias(dados.quantidadePortarias);
      setQuantidadeUnidades(dados.quantidadeUnidades);
      setQuantidadeBlocos(dados.quantidadeBlocos);
      setExigeIdentificacao(dados.exigeIdentificacao);
      setChaveAcesso(dados.chaveAcesso);
      setLogradouro(dados.logradouro);
      setNumero(dados.numero);
      setComplemento(dados.complemento);
      setBairro(dados.bairro);
      setCidade(dados.cidade);
      setUf(dados.uf);
      setCep(dados.cep);
    }
  }

  async function salvar() {
    let data = { id, nome, tipoCondominio, quantidadePortarias, quantidadeUnidades, quantidadeBlocos, exigeIdentificacao, chaveAcesso, logradouro, numero, complemento, bairro, cidade, uf, cep };
    data = JSON.stringify(data);
    if (idParam == null) {
        await axios
        .post(baseURL, data, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then(function (response) {
          mensagemSucesso(`Condomínio ${nome} cadastrado com sucesso!`);
          navigate(`/listagem-condominios`);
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
          mensagemSucesso(`Condomínio ${nome} alterado com sucesso!`);
          navigate(`/listagem-condominios`);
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
    setTipoCondominio(dados.tipoCondominio);
    setQuantidadePortarias(dados.quantidadePortarias);
    setQuantidadeUnidades(dados.quantidadeUnidades);
    setQuantidadeBlocos(dados.quantidadeBlocos);
    setExigeIdentificacao(dados.exigeIdentificacao);
    setChaveAcesso(dados.chaveAcesso);
    setLogradouro(dados.logradouro);
    setNumero(dados.numero);
    setComplemento(dados.complemento);
    setBairro(dados.bairro);
    setCidade(dados.cidade);
    setUf(dados.uf);
    setCep(dados.cep);
  }
  }

    useEffect(() => {
    buscar(); // eslint-disable-next-line
  }, [id]);

  if (!dados) return null;
  return (
    <div className='container'>
      <Card title='Cadastro de Condomínio'>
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
              <FormGroup label='Tipo do Condomínio: *' htmlFor='selectTipoCondominio'>
                <select
                    className='form-select'
                    id='selectTipoCondominio'
                    name='tipoCondominio'
                    value={tipoCondominio}
                    onChange={(e) => setTipoCondominio(e.target.value)}
                >
                    <option value='Prédio'>Prédio</option>
                    <option value='Casa'>Casa</option>
                </select>
            </FormGroup>
              <FormGroup label='Quantidade de Portarias: *' htmlFor='inputQuantidadePortarias'>
                <input
                  type='text'
                  id='inputQuantidadePortarias'
                  value={quantidadePortarias}
                  className='form-control'
                  name='quantidadePortarias'
                  onChange={(e) => setQuantidadePortarias(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Quantidade de Unidades: *' htmlFor='inputQuantidadeUnidades'>
                <input
                  type='text'
                  id='inputQuantidadeUnidades'
                  value={quantidadeUnidades}
                  className='form-control'
                  name='quantidadeUnidades'
                  onChange={(e) => setQuantidadeUnidades(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Quantidade de Blocos: *' htmlFor='inputQuantidadeBlocos'>
                <input
                  type='text'
                  id='inputQuantidadeBlocos'
                  value={quantidadeBlocos}
                  className='form-control'
                  name='quantidadeBlocos'
                  onChange={(e) => setQuantidadeBlocos(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Chave de Acesso: *' htmlFor='inputChaveAcesso'>
                <input
                  type='text'
                  id='inputChaveAcesso'
                  value={chaveAcesso}
                  className='form-control'
                  name='chaveAcesso'
                  onChange={(e) => setChaveAcesso(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Exige Identificação: *' htmlFor='selectExigeIdentificacao'>
                <select
                  className='form-select'
                  id='selectExigeIdentificacao'
                  name='exigeIdentificacao'
                  value={exigeIdentificacao}
                  onChange={(e) => setExigeIdentificacao(e.target.value)}
                  >
                  <option value=''>Selecione</option>
                  <option value='Sim'>Sim</option>
                  <option value='Não'>Não</option>
                </select>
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
              <FormGroup label='Número: *' htmlFor='inputNumero'>
                <input
                  type='text'
                  id='inputNumero'
                  value={numero}
                  className='form-control'
                  name='numero'
                  onChange={(e) => setNumero(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Complemento: *' htmlFor='inputComplemento'>
                <input
                  type='text'
                  id='inputComplemento'
                  value={complemento}
                  className='form-control'
                  name='complemento'
                  onChange={(e) => setComplemento(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Bairro: *' htmlFor='inputBairro'>
                <input
                  type='text'
                  id='inputBairro'
                  value={bairro}
                  className='form-control'
                  name='bairro'
                  onChange={(e) => setBairro(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='Cidade: *' htmlFor='inputCidade'>
                <input
                  type='text'
                  id='inputCidade'
                  value={cidade}
                  className='form-control'
                  name='cidade'
                  onChange={(e) => setCidade(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='UF: *' htmlFor='inputUf'>
                <input
                  type='text'
                  id='inputUf'
                  value={uf}
                  className='form-control'
                  name='uf'
                  onChange={(e) => setUf(e.target.value)}
                />
              </FormGroup>
              <FormGroup label='CEP: *' htmlFor='inputCep'>
                <input
                  type='text'
                  id='inputCep'
                  value={cep}
                  className='form-control'
                  name='cep'
                  onChange={(e) => setCep(e.target.value)}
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

export default CadastroCondominio;