

function calcularSucessor() {
    var num = parseFloat(document.getElementById("num1").value);
    
    if (isNaN(num)) {
        document.getElementById("res1").innerHTML = "Põe um número!";
        return;
    }
    
    var seguinte = num + 1;
    
    document.getElementById("res1").innerHTML = 
        "Número: " + num + "<br>Segue: " + seguinte;
    
    console.log("Sucessor de " + num + " é " + seguinte);
}


function calcularAntecessor() {
    var num = parseFloat(document.getElementById("num1").value);
    
    if (isNaN(num)) {
        document.getElementById("res1").innerHTML = "Põe um número!";
        return;
    }
    
    var anterior = num - 1;
    
    document.getElementById("res1").innerHTML = 
        "Número: " + num + "<br>Anterior: " + anterior;
    
    console.log("Antecessor de " + num + " é " + anterior);
}



function calcularRetangulo() {
    var base = parseFloat(document.getElementById("baseRet").value);
    var altura = parseFloat(document.getElementById("alturaRet").value);
    
    if (isNaN(base) || isNaN(altura)) {
        document.getElementById("res2").innerHTML = "Preenche ambos!";
        return;
    }
    
    var area = base * altura;
    var perimetro = 2 * (base + altura);
    
    document.getElementById("res2").innerHTML = 
        "Base: " + base + ", Altura: " + altura + 
        "<br>Área: " + area + 
        "<br>Perímetro: " + perimetro;
    
    alert("Área: " + area + " | Perímetro: " + perimetro);
}



function anosParaDias() {
    var anos = parseFloat(document.getElementById("idadeAnos").value);
    
    if (isNaN(anos)) {
        document.getElementById("res3").innerHTML = "Põe idade!";
        return;
    }
    
    var dias = anos * 365;
    
    document.getElementById("res3").innerHTML = 
        anos + " anos = " + dias + " dias";
    
    console.log(anos + " anos em dias: " + dias);
}



function diasParaAnos() {
    var dias = parseFloat(document.getElementById("idadeDias").value);
    
    if (isNaN(dias)) {
        document.getElementById("res4").innerHTML = "Põe dias!";
        return;
    }
    
    var anos = dias / 365;
    
    document.getElementById("res4").innerHTML = 
        dias + " dias = " + anos.toFixed(2) + " anos";
    
    console.log(dias + " dias em anos: " + anos);
}



function calcularDesconto() {
    var preco = parseFloat(document.getElementById("precoProduto").value);
    
    if (isNaN(preco)) {
        document.getElementById("res5").innerHTML = "Põe preço!";
        return;
    }
    
    var desconto = preco * 0.10;
    var precoFinal = preco - desconto;
    
    document.getElementById("res5").innerHTML = 
        "Preço original: " + preco + "€" +
        "<br>Desconto (10%): " + desconto.toFixed(2) + "€" +
        "<br>Preço final: " + precoFinal.toFixed(2) + "€";
    
    alert("Preço com desconto: " + precoFinal.toFixed(2) + "€");
}



function operacoesVarias() {
    var num = parseFloat(document.getElementById("numeroOperacoes").value);
    
    if (isNaN(num)) {
        document.getElementById("res6").innerHTML = "Põe número!";
        return;
    }
    
    var metade = num / 2;
    var dobro = num * 2;
    var quadrado = num * num;
    var cubo = num * num * num;
    
    document.getElementById("res6").innerHTML = 
        "Número: " + num +
        "<br>Metade: " + metade +
        "<br>Dobro: " + dobro +
        "<br>Quadrado: " + quadrado +
        "<br>Cubo: " + cubo;
    
    console.log("Metade: " + metade + ", Dobro: " + dobro);
}



function calcularCirculo() {
    var raio = parseFloat(document.getElementById("raioCirculo").value);
    
    if (isNaN(raio)) {
        document.getElementById("res7").innerHTML = "Põe raio!";
        return;
    }
    
    const PI = 3.1416;
    
    var area = PI * raio * raio;
    var perimetro = 2 * PI * raio;
    
    document.getElementById("res7").innerHTML = 
        "Raio: " + raio +
        "<br>Área: " + area.toFixed(2) +
        "<br>Perímetro: " + perimetro.toFixed(2);
    
    console.log("Área círculo: " + area.toFixed(2));
    alert("Área: " + area.toFixed(2) + " | Perímetro: " + perimetro.toFixed(2));
}



function limparTudo() {
    var resultados = document.getElementsByClassName("resultado");
    for(var i = 0; i < resultados.length; i++) {
        resultados[i].innerHTML = "";
    }
}