package com.example.condapi;

import com.example.condapi.model.entity.Morador;
import com.example.condapi.model.repository.MoradorRepository;
import com.example.condapi.service.MoradorService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MoradorServiceTest {

    @Mock
    private MoradorRepository moradorRepository;

    @InjectMocks
    private MoradorService moradorService;

    @Test
    void deveSalvarMoradorComSucesso() {
        Morador morador = criarMoradorValido();

        when(moradorRepository.save(any())).thenReturn(morador);

        Morador salvo = moradorService.salvar(morador);

        assertNotNull(salvo);
        verify(moradorRepository).save(any());
    }

    private Morador criarMoradorValido() {
        Morador m = new Morador();
        m.setNome("Morador Teste");
        m.setCpf("12345678909");
        m.setCelularPessoal("11999998888");
        m.setCelularComercial("1133334444");
        m.setEmail("teste@email.com");
        m.setStatusProprietario("Sim");
        return m;
    }
}