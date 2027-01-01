package com.example.condapi;

import com.example.condapi.api.controller.MoradorController;
import com.example.condapi.security.JwtService;
import com.example.condapi.service.MoradorService;
import com.example.condapi.service.UsuarioService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(MoradorController.class)
@AutoConfigureMockMvc(addFilters = false)
class MoradorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private MoradorService moradorService;

    @MockitoBean
    private UsuarioService usuarioService;

    @MockitoBean
    private JwtService jwtService;

    @Test
    void deveRetornarStatus200AoListarMoradores() throws Exception {
        when(moradorService.getMoradores()).thenReturn(List.of());

        mockMvc.perform(get("/api/v1/moradores"))
                .andExpect(status().isOk());
    }
}