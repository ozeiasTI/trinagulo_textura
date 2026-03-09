document.getElementById("formTriangulo").addEventListener("submit", function (evento) {
    evento.preventDefault();

    var imagemPadrao = "img/triangulos/triangulo_textural_quoos.com.br.png";

    var argila = Number(document.getElementById("argila").value);
    var silte = Number(document.getElementById("silte").value);
    var areia = Number(document.getElementById("areia").value);

    var total = argila + silte + areia;
    
    var mensagem = document.getElementById("mensagem");
    var imagem = document.getElementById("imagemResultado");
    var resultado = null;

    if (isNaN(total) || total !== 100) {
        mensagem.textContent = "A soma precisa ser 100. Total: " + total;
        imagem.src = imagemPadrao;
        imagem.alt = "Triangulo textural";
        return;
    }

    switch (true) {
        case argila > 40 && argila < 60 && silte < 40 && areia < 45:
            resultado = { nome: "Argila", arquivo: "img/triangulos/argila_triangulo_textural_quoos.com.br.png" };
            break;
        case argila >= 60 && silte < 40 && areia < 40:
            resultado = { nome: "Muito Argilosa", arquivo: "img/triangulos/muito_argilosa_triangulo_textural_quoos.com.br.png" };
            break;
        case argila >= 40 && silte >= 40:
            resultado = { nome: "Argilo Siltosa", arquivo: "img/triangulos/argilo_siltosa_triangulo_textural_quoos.com.br.png" };
            break;
        case argila > 35 && areia >= 45:
            resultado = { nome: "Argilo Arenosa", arquivo: "img/triangulos/argilo_arenosa_triangulo_textural_quoos.com.br.png" };
            break;
        case argila > 27 && argila < 40 && areia > 20 && areia < 45:
            resultado = { nome: "Franco Argilosa", arquivo: "img/triangulos/franco_argilosa_triangulo_textural_quoos.com.br.png" };
            break;
        case argila >= 20 && argila <= 35 && silte <= 28 && areia >= 45:
            resultado = { nome: "Franco Argilo Arenosa", arquivo: "img/triangulos/franco_argilo_arenosa_triangulo_textural_quoos.com.br.png" };
            break;
        case argila >= 27 && argila <= 40 && areia <= 20:
            resultado = { nome: "Franco Argilo Siltosa", arquivo: "img/triangulos/franco_argilo_siltosa_triangulo_textural_quoos.com.br.png" };
            break;
        case (argila >= 12 && argila < 27 && silte >= 50) || (argila <= 12 && silte >= 50 && silte <= 80):
            resultado = { nome: "Franco Siltosa", arquivo: "img/triangulos/franco_siltosa_triangulo_textural_quoos.com.br.png" };
            break;
        case argila < 12 && silte > 80:
            resultado = { nome: "Silte", arquivo: "img/triangulos/silte_triangulo_textural_quoos.com.br.png" };
            break;
        case argila >= 7 && argila <= 27 && silte >= 28 && silte < 50 && areia < 52:
            resultado = { nome: "Franca", arquivo: "img/triangulos/franca_triangulo_textural_quoos.com.br.png" };
            break;
        case (argila < 7 && silte < 50 && areia < 52 && areia > 43) || (argila < 20 && areia >= 52 && silte + 2 * argila > 30):
            resultado = { nome: "Franco Arenoso", arquivo: "img/triangulos/franco_arenoso_triangulo_textural_quoos.com.br.png" };
            break;
        case (silte + 2 * argila <= 30 && areia >= 70 && areia < 85) || (silte + 1.5 * argila > 15 && areia >= 85 && areia <= 90):
            resultado = { nome: "Areia Franca", arquivo: "img/triangulos/areia_franca_triangulo_textural_quoos.com.br.png" };
            break;
        case silte + 1.5 * argila <= 15 && areia >= 85:
            resultado = { nome: "Areia", arquivo: "img/triangulos/areia_triangulo_textural_quoos.com.br.png" };
            break;
        default:
            break;
    }

    if (!resultado) {
        mensagem.textContent = "Nenhuma classe encontrada para esses valores.";
        imagem.src = imagemPadrao;
        imagem.alt = "Triangulo textural";
        return;
    }

    mensagem.textContent = "Classe: " + resultado.nome;
    imagem.src = resultado.arquivo;
    imagem.alt = resultado.nome;
});
