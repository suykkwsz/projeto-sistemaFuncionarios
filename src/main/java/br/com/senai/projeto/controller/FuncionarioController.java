package br.com.senai.projeto.controller;

import br.com.senai.projeto.model.Funcionario;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class FuncionarioController {

    @GetMapping("/api/funcionarios")
    public List<Funcionario> listar() {
        return List.of(
                new Funcionario(1, "Carlos Silva", "Analista", 4500),
                new Funcionario(2, "Mariana Souza", "Gerente", 7500),
                new Funcionario(3, "Pedro Trindade", "BackEnd", 12000),
                new Funcionario(4, "Amanda Campillo", "Dona da porra toda", 529729429)

        );
    }

}

