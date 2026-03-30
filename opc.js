export function calcularMedia(nota1, nota2, nota3){
    let media = (nota1 + nota2 + nota3) / 3
    return media
}

export function definirStatus(media, tdStatus){

    let linha = tdStatus.parentElement; // pega a linha (tr)

    if(media < 4){
        tdStatus.textContent = "REPROVADO";

        linha.style.color = "red";
        linha.style.fontWeight = "bold";

    } else if(media < 6){
        tdStatus.textContent = "RECUPERAÇÃO";

        linha.style.fontSize = "15px";
        linha.style.backgroundColor = "#d3d3d3";

    } else{
        tdStatus.textContent = "APROVADO";

        linha.style.border = "2px solid green";
    }
}

