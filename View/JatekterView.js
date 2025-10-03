import LampaView from "../View/LampaView.js";

export default class JatekterView {
    constructor(szuloElem, modell) {
        this.szuloElem = szuloElem;
        this.modell = modell;
        this.lampaViewLista = [];

        for (let i = 0; i < this.modell.getLista().length; i++) {
            const lampaView = new LampaView(i, this.szuloElem);
            lampaView.megjelenit(this.modell.getLista()[i] ? "fel" : "le");
            this.lampaViewLista.push(lampaView);
        }
        
    }

    megjelenit() {
        const lista = this.modell.getLista();
        for (let i = 0; i < lista.length; i++) {
            this.lampaViewLista[i].megjelenit(lista[i] ? "fel" : "le");
        }
    }
}
