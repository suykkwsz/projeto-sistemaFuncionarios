package br.com.senai.projeto.controller;

import br.com.senai.projeto.model.Login;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class LoginController {

    @PostMapping("/login")
    public boolean autenticar(@RequestBody Login login) {
        if (login.getUsuario().equals("diabo") &&
                login.getSenha().equals("666")) {
            return true;
        }
        return false;
    }
}


