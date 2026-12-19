const baralho = [
  // Ás
  "Ás de Paus",
  "Ás de Copas",
  "Ás de Espadas",
  "Ás de Ouros",

  // 2
  "2 de Paus",
  "2 de Copas",
  "2 de Espadas",
  "2 de Ouros",

  // 3
  "3 de Paus",
  "3 de Copas",
  "3 de Espadas",
  "3 de Ouros",

  // 4
  "4 de Paus",
  "4 de Copas",
  "4 de Espadas",
  "4 de Ouros",

  // 5
  "5 de Paus",
  "5 de Copas",
  "5 de Espadas",
  "5 de Ouros",

  // 6
  "6 de Paus",
  "6 de Copas",
  "6 de Espadas",
  "6 de Ouros",

  // 7
  "7 de Paus",
  "7 de Copas",
  "7 de Espadas",
  "7 de Ouros",

  // 8
  "8 de Paus",
  "8 de Copas",
  "8 de Espadas",
  "8 de Ouros",

  // 9
  "9 de Paus",
  "9 de Copas",
  "9 de Espadas",
  "9 de Ouros",

  // 10
  "10 de Paus",
  "10 de Copas",
  "10 de Espadas",
  "10 de Ouros",

  // Valete
  "Valete de Paus",
  "Valete de Copas",
  "Valete de Espadas",
  "Valete de Ouros",

  // Dama
  "Dama de Paus",
  "Dama de Copas",
  "Dama de Espadas",
  "Dama de Ouros",

  // Rei
  "Rei de Paus",
  "Rei de Copas",
  "Rei de Espadas",
  "Rei de Ouros"
];
let cartaAleatoria
let actualHand = [];
let swtAction = ""
let Continue = true
let cardHand = Number(prompt("Quantas cartas deseja comprar do baraho?"))
for(let i=1; i<=cardHand; i++){
cartaAleatoria = Math.floor(Math.random() * baralho.length)
actualHand.unshift(baralho[cartaAleatoria]);

}
alert("Sua mão:\n" + actualHand.join(", ") + ".")

while(Continue==true){
    swtAction = prompt(`        Adicionar uma carta à mão - digite ADD
        Puxar uma carta -Digite DRAW
        Sair do programa - Digite Sair`).toLowerCase()
    
    switch(swtAction){
        case ("add"):
            cartaAleatoria = Math.floor(Math.random() * baralho.length)
            actualHand.unshift(baralho[cartaAleatoria]);
            alert("Sua mão:\n" + actualHand.join(", ") + ".")
            break;
        case("draw"):
        let cartaPuxada = actualHand.shift()
        alert("Você puxou a carta: " + cartaPuxada)
        break;
        case("sair"):
        Continue = false
        break;
        default:
            alert("Opção inválida")
            break;
    }
    

}
