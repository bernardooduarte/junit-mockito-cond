import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import Stack from '@mui/material/Stack';

import Card from '../components/card';
import FormGroup from '../components/form-group';

import { mensagemSucesso, mensagemErro } from '../components/toastr';

import '../custom.css';

import axios from 'axios';
import { BASE_URL } from '../config/axios';

function CadastroUnidade() {
    const { idParam } = useParams();
    const navigate = useNavigate();
    const baseURL = `${BASE_URL}/unidades`;

    const [id, setId] = useState('');
    const [numero, setNumero] = useState('');
    const [rua, setRua] = useState('');
    const [petFriendly, setPetFriendly] = useState(false);
    const [idCondominio, setIdCondominio] = useState(0); 
    const [idBloco, setIdBloco] = useState(0);
    const [quantidadeVagas, setQuantidadeVagas] = useState(0);

    const [dados, setDados] = useState([]);
    const [dadosCondominios, setDadosCondominios] = useState([]);
    const [dadosBlocos, setDadosBlocos] = useState([]);

    useEffect(() => {
        axios.get(`${BASE_URL}/condominios`).then((response) => {
            setDadosCondominios(response.data);
        });
        axios.get(`${BASE_URL}/blocos`).then((response) => {
            setDadosBlocos(response.data);
        });
    }, []);

    useEffect(() => {
        buscar(); // eslint-disable-next-line
    }, [id]);

    async function buscar() {
        if (idParam != null) {
            const response = await axios.get(`${baseURL}/${idParam}`);
            const unidade = response.data;
            setDados(unidade);
            setId(unidade.id);
            setNumero(unidade.numero);
            setRua(unidade.rua);
            setPetFriendly(unidade.petFriendly);
            setIdBloco(unidade.idBloco);
            setQuantidadeVagas(unidade.quantidadeVagas);

            
            const bloco = dadosBlocos.find((b) => b.id === unidade.idBloco);
            if (bloco) setIdCondominio(bloco.idCondominio);
        }
    }

    async function salvar() {
        let data = { id, numero, rua, petFriendly, idBloco, quantidadeVagas };
        data = JSON.stringify(data);
        try {
            if (idParam == null) {
                await axios.post(baseURL, data, {
                    headers: { 'Content-Type': 'application/json' },
                });
                mensagemSucesso(`Unidade ${numero} cadastrada com sucesso!`);
            } else {
                await axios.put(`${baseURL}/${idParam}`, data, {
                    headers: { 'Content-Type': 'application/json' },
                });
                mensagemSucesso(`Unidade ${numero} alterada com sucesso!`);
            }
            navigate(`/listagem-unidades`);
        } catch (error) {
            mensagemErro(error.response.data);
        }
    }

    function inicializar() {
        setId('');
        setNumero('');
        setRua('');
        setPetFriendly(false);
        setIdCondominio(0);
        setIdBloco(0);
        setQuantidadeVagas(0);
    }

    
    const blocosFiltrados = dadosBlocos.filter(
        (bloco) => bloco.idCondominio === Number(idCondominio)
    );

    if (!dadosBlocos || !dadosCondominios) return null;

    return (
        <div className='container'>
            <Card title='Cadastro de Unidade'>
                <div className='row'>
                    <div className='col-lg-12'>
                        <div className='bs-component'>

                            <FormGroup label='Condomínio: *' htmlFor='selectCondominio'>
                                <select
                                    className='form-select'
                                    id='selectCondominio'
                                    name='idCondominio'
                                    value={idCondominio}
                                    onChange={(e) => {
                                        setIdCondominio(e.target.value);
                                        setIdBloco(0); // Resetar o bloco ao trocar condomínio
                                    }}
                                >
                                    <option value='0'>Selecione</option>
                                    {dadosCondominios.map((cond) => (
                                        <option key={cond.id} value={cond.id}>
                                            {cond.nome}
                                        </option>
                                    ))}
                                </select>
                            </FormGroup>

                            <FormGroup label='Bloco: *' htmlFor='selectBloco'>
                                <select
                                    className='form-select'
                                    id='selectBloco'
                                    name='idBloco'
                                    value={idBloco}
                                    onChange={(e) => setIdBloco(e.target.value)}
                                >
                                    <option value='0'>Selecione</option>
                                    {blocosFiltrados.map((bloco) => (
                                        <option key={bloco.id} value={bloco.id}>
                                            {bloco.nome}
                                        </option>
                                    ))}
                                </select>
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

                            <FormGroup label='Rua: *' htmlFor='inputRua'>
                                <input
                                    type='text'
                                    id='inputRua'
                                    value={rua}
                                    className='form-control'
                                    name='rua'
                                    onChange={(e) => setRua(e.target.value)}
                                />
                            </FormGroup>

                            <FormGroup label='Pet Friendly: *' htmlFor='selectPetFriendly'>
                                <select
                                    className='form-select'
                                    id='selectPetFriendly'
                                    name='petFriendly'
                                    value={petFriendly}
                                    onChange={(e) => setPetFriendly(e.target.value === 'true')}
                                >
                                    <option value='false'>Não</option>
                                    <option value='true'>Sim</option>
                                </select>
                            </FormGroup>

                            <FormGroup label='Quantidade de Vagas: *' htmlFor='inputQuantidadeVagas'>
                                <input
                                    type='number'
                                    id='inputQuantidadeVagas'
                                    value={quantidadeVagas}
                                    className='form-control'
                                    name='quantidadeVagas'
                                    onChange={(e) => setQuantidadeVagas(e.target.value)}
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

export default CadastroUnidade;
