<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Site da Escola</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header>
        <img src="imagens/logo.png" alt="Logo da Escola">
        <h1>Bem-vindo ao Site da Escola!</h1>
    </header>
    
    <nav>
        <ul>
            <li><a href="index.html">Início</a></li>
            <li><a href="historia.html">História</a></li>
            <li><a href="cursos.html">Cursos</a></li>
            <li><a href="contato.html">Contato</a></li>
        </ul>
    </nav>
    
    <section>
        <h2>Bem-vindo à nossa escola!</h2>
        <p>Aqui você encontra informações sobre nossa instituição, cursos e muito mais.</p>
    </section>

    <footer>
        <p>&copy; 2025 Escola Exemplo. Todos os direitos reservados.</p>
    </footer>
</body>
</html>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>História da Escola</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header>
        <img src="imagens/logo.png" alt="Logo da Escola">
        <h1>História da Escola</h1>
    </header>
    
    <nav>
        <ul>
            <li><a href="index.html">Início</a></li>
            <li><a href="historia.html">História</a></li>
            <li><a href="cursos.html">Cursos</a></li>
            <li><a href="contato.html">Contato</a></li>
        </ul>
    </nav>
    
    <section>
        <h2>Nossa História</h2>
        <p>A nossa escola foi fundada em 1980, com o objetivo de oferecer uma educação de qualidade para todos os estudantes da região. Ao longo dos anos, a escola se expandiu e se tornou um pilar importante na comunidade.</p>
    </section>

    <footer>
        <p>&copy; 2025 Escola Exemplo. Todos os direitos reservados.</p>
    </footer>
</body>
</html>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cursos da Escola</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header>
        <img src="imagens/logo.png" alt="Logo da Escola">
        <h1>Cursos Oferecidos</h1>
    </header>
    
    <nav>
        <ul>
            <li><a href="index.html">Início</a></li>
            <li><a href="historia.html">História</a></li>
            <li><a href="cursos.html">Cursos</a></li>
            <li><a href="contato.html">Contato</a></li>
        </ul>
    </nav>
    
    <section>
        <h2>Cursos Disponíveis</h2>
        <ul>
            <li>Matemática</li>
            <li>Português</li>
            <li>Ciências</li>
            <li>História</li>
            <li>Geografia</li>
        </ul>
    </section>

    <footer>
        <p>&copy; 2025 Escola Exemplo. Todos os direitos reservados.</p>
    </footer>
</body>
</html>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contato</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header>
        <img src="imagens/logo.png" alt="Logo da Escola">
        <h1>Contato</h1>
    </header>
    
    <nav>
        <ul>
            <li><a href="index.html">Início</a></li>
            <li><a href="historia.html">História</a></li>
            <li><a href="cursos.html">Cursos</a></li>
            <li><a href="contato.html">Contato</a></li>
        </ul>
    </nav>
    
    <section>
        <h2>Fale Conosco</h2>
        <p>Para entrar em contato conosco, preencha o formulário abaixo ou envie um e-mail para <a href="mailto:contato@escola.com">contato@escola.com</a>.</p>
        <form>
            <label for="nome">Nome:</label><br>
            <input type="text" id="nome" name="nome"><br><br>
            <label for="email">E-mail:</label><br>
            <input type="email" id="email" name="email"><br><br>
            <label for="mensagem">Mensagem:</label><br>
            <textarea id="mensagem" name="mensagem" rows="4" cols="50"></textarea><br><br>
            <button type="submit">Enviar</button>
        </form>
    </section>

    <footer>
        <p>&copy; 2025 Escola Exemplo. Todos os direitos reservados.</p>
    </footer>
</body>
</html>
/* Resetando alguns estilos padrões */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #f4f4f4;
    color: #333;
}

header {
    background-color: #4CAF50;
    color: white;
    text-align: center;
    padding: 1rem;
}

nav {
    background-color: #333;
}

nav ul {
    list-style-type: none;
    display: flex;
    justify-content: center;
    padding: 10px 0;
}

nav ul li {
    margin: 0 20px;
}

nav ul li a {
    color: white;
    text-decoration: none;
}

section {
    padding: 20px;
    background-color: #fff;
    margin: 20px;
}

footer {
    text-align: center;
    padding: 1rem;
    background-color: #333;
    color: white;
}

form {
    display: flex;
    flex-direction: column;
    max-width: 500px;
    margin: 0 auto;
}

form label, form input, form textarea {
    margin-bottom: 10px;
}

form input, form textarea {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
}
git add .
git commit -m "Estrutura inicial do site com páginas HTML e CSS"
git push origin main
