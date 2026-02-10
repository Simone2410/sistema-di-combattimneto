export class Player
{
    nome: string;
    vita: number;
    attacco: number;
    difesa: number;


constructor (nome: string, vita: number, attacco: number, difesa: number)
{
    this.nome = nome;
    this. vita = vita;
    this.attacco = attacco;
    this.difesa = difesa;
}

attacca(avversario:Player): void {
    const danno = Math.max(0, this.attacco);
    avversario.vita -= danno;
    console.log(this.nome + " attacca " + avversario.nome + " e infligge " + danno);
}

curati():void {
    const punticura = this.difesa;
    this.vita = Math.min(100, this.vita + punticura);
    console.log(this.nome + " si è curato di: " + punticura + " HP. Vita attuale: " + this.vita);
}
}
