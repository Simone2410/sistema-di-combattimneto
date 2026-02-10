import {Player} from "./player";
 
function main(): void
{
    const player1 = new Player("Openda", 100,15,8);
    const player2 = new Player("David", 100, 20, 5);

    let turnoDi: number = Math.floor(Math.random() *2) + 1;

    const paragrafoOutput1 = document.getElementById("output1")!;
    const paragrafoOutput2 = document.getElementById("output2")!;
    const bottoneAttacca1 = document.getElementById("attacca1")!;
    const bottoneAttacca2 = document.getElementById("attacca2")!;
    const bottoneCura1 = document.getElementById("cura1")!;
    const bottoneCura2 = document.getElementById("cura2")!; 

    const aggiornaUI = () => {
        paragrafoOutput1.innerText = `${player1.nome}: HP ${player1.vita}`;
        paragrafoOutput2.innerText = `${player2.nome}: HP ${player2.vita}`;

    if (player1.vita <= 0 || player2.vita <= 0) {
        const vincitore = player1.vita > 0 ? player1.nome : player2.nome;
        paragrafoOutput1.innerText = 'GARA CONCLUSA!';
        paragrafoOutput2.innerText = 'Il vincitore è ' + vincitore; 

        [bottoneAttacca1, bottoneAttacca2, bottoneCura1, bottoneCura2].forEach (b => (b as HTMLButtonElement).disabled  = true);
        return;
    }

    (bottoneAttacca1 as HTMLButtonElement).disabled = (turnoDi !== 1);
    (bottoneCura1 as HTMLButtonElement). disabled = (turnoDi !== 1 || player1.vita >= 100);

    (bottoneAttacca2 as HTMLButtonElement).disabled = (turnoDi !== 2);
    (bottoneCura2 as HTMLButtonElement).disabled = (turnoDi !== 2 || player2.vita >= 100);
};

aggiornaUI();
bottoneAttacca1.addEventListener("click", () => {
    player1.attacca(player2);
    turnoDi = 2;
    aggiornaUI();
});

bottoneAttacca2.addEventListener("click", () => {
    player2.attacca(player1);
    turnoDi = 1;
    aggiornaUI();
});

bottoneCura1.addEventListener("click", () => {
    player1.curati();
    turnoDi = 2;
    aggiornaUI();
});

bottoneCura2.addEventListener("click", () => {
    player2.curati();
    turnoDi = 1;
    aggiornaUI();
});

}

main();
