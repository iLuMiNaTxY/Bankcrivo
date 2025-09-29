
function validarNome() {
    let nome = document.getElementById("nome").value;
    let erroNome = document.getElementById("erro-nome");
    
    if (nome === "") {
        erroNome.textContent = "Por favor, preencha seu nome.";
        return false;
    } else {
        erroNome.textContent = "";
        return true;
    }
}

function validarCPF() {
    let cpf = document.getElementById("cpf").value;
    let erroCPF = document.getElementById("erro-cpf");
    let formatoValido = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf);
    
    if (cpf === "") {
        erroCPF.textContent = "Por favor, preencha seu CPF.";
        return false;
    } else if (!formatoValido) {
        erroCPF.textContent = "Formato inválido (use: 000.000.000-00).";
        return false;
    } else {
        erroCPF.textContent = "";
        return true;
    }
}

function validarIdade() {
    let dataNasc = document.getElementById("data-nascimento").value;
    let erroIdade = document.getElementById("erro-idade");
    
    if (dataNasc === "") {
        erroIdade.textContent = "Por favor, preencha sua data de nascimento.";
        return false;
    } else {
        let anoNasc = new Date(dataNasc).getFullYear();
        let idade = new Date().getFullYear() - anoNasc;
        
        if (idade < 18) {
            erroIdade.textContent = "Você precisa ter 18 anos ou mais.";
            return false;
        } else {
            erroIdade.textContent = "";
            return true;
        }
    }
}

// Máscara para celular (formato: (DDD) 99999-9999)
document.getElementById("celular").addEventListener("input", function() {
    let celular = this.value.replace(/\D/g, "");
    
    if (celular.length > 2) {
        celular = `(${celular.substring(0, 2)}) ${celular.substring(2)}`;
    }
    if (celular.length > 10) {
        celular = `${celular.substring(0, 10)}-${celular.substring(10, 14)}`;
    }
    
    this.value = celular;
});

function validarCelular() {
    let celular = document.getElementById("celular").value;
    let erroCelular = document.getElementById("erro-celular");
    let formatoValido = /^\(\d{2}\) \d{5}-\d{4}$/.test(celular);
    
    if (celular === "") {
        erroCelular.textContent = "Por favor, preencha seu celular.";
        return false;
    } else if (!formatoValido) {
        erroCelular.textContent = "Formato inválido (use: (00) 00000-0000).";
        return false;
    } else {
        erroCelular.textContent = "";
        return true;
    }
}

function validarEmail() {
    let email = document.getElementById("email").value;
    let erroEmail = document.getElementById("erro-email");
    let formatoValido = /^[^@]+@[^@]+\.[^@]+$/.test(email);
    
    if (email === "") {
        erroEmail.textContent = "Por favor, preencha seu e-mail.";
        return false;
    } else if (!formatoValido) {
        erroEmail.textContent = "Formato inválido (exemplo: nome@email.com).";
        return false;
    } else {
        erroEmail.textContent = "";
        return true;
    }
}

function validarConfirmarEmail() {
    let email = document.getElementById("email").value;
    let confirmarEmail = document.getElementById("confirmar-email").value;
    let erroConfirmarEmail = document.getElementById("erro-confirmar-email");
    
    if (confirmarEmail === "") {
        erroConfirmarEmail.textContent = "Por favor, confirme seu e-mail.";
        return false;
    } else if (email !== confirmarEmail) {
        erroConfirmarEmail.textContent = "Os e-mails não coincidem.";
        return false;
    } else {
        erroConfirmarEmail.textContent = "";
        return true;
    }
}

function validarSenha() {
    let senha = document.getElementById("senha").value;
    let erroSenha = document.getElementById("erro-senha");
    let temNumero = /\d/.test(senha);
    let temMaiuscula = /[A-Z]/.test(senha);
    
    if (senha === "") {
        erroSenha.textContent = "Por favor, crie uma senha.";
        return false;
    } else if (senha.length < 8) {
        erroSenha.textContent = "A senha deve ter 8+ caracteres.";
        return false;
    } else if (!temNumero) {
        erroSenha.textContent = "A senha deve conter um número.";
        return false;
    } else if (!temMaiuscula) {
        erroSenha.textContent = "A senha deve conter uma letra maiúscula.";
        return false;
    } else {
        erroSenha.textContent = "";
        return true;
    }
}

function validarConfirmarSenha() {
    let senha = document.getElementById("senha").value;
    let confirmarSenha = document.getElementById("confirmar-senha").value;
    let erroConfirmarSenha = document.getElementById("erro-confirmar-senha");
    
    if (confirmarSenha === "") {
        erroConfirmarSenha.textContent = "Por favor, confirme sua senha.";
        return false;
    } else if (senha !== confirmarSenha) {
        erroConfirmarSenha.textContent = "As senhas não coincidem.";
        return false;
    } else {
        erroConfirmarSenha.textContent = "";
        return true;
    }
}

function criarConta() {
    let nomeValido = validarNome();
    let cpfValido = validarCPF();
    let idadeValida = validarIdade();
    let celularValido = validarCelular();
    let emailValido = validarEmail();
    let confirmarEmailValido = validarConfirmarEmail();
    let senhaValida = validarSenha();
    let confirmarSenhaValida = validarConfirmarSenha();
    
    if (nomeValido && cpfValido && idadeValida && celularValido && emailValido && confirmarEmailValido && senhaValida && confirmarSenhaValida) {
        alert("Conta criada com sucesso! Redirecionando...");
        window.location.href = "cartoes.html";
    }
}

