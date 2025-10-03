import JatekterView from "../View/JatekterView.js";

export default class LightOnController {
    constructor(modell, szuloElem) {
        this.modell = modell;
        this.jatekterView = new JatekterView(szuloElem, modell);
        this.statuszElem = document.getElementById("statusz");
        this.jatekVege= false;
        this.esemenykezelo();

        const ujJatekBtn = document.querySelector(".gomb");
        ujJatekBtn.addEventListener("click", () => this.ujJatek());
    }

    esemenykezelo() {
        window.addEventListener("lampakivalasztva", (event) => {
            if(this.jatekVege) return;
            const index = event.detail;
            this.kattintas(index);
        });
    }

    kattintas(index) {
        this.modell.kapcsolLampa(index);
        const szomszedok = this.getSzomszedok(index);
        for (let i = 0; i < szomszedok.length; i++) {
            this.modell.kapcsolLampa(szomszedok[i]);
        }
        this.jatekterView.megjelenit();
        const lista = this.modell.getLista();
        const osszesFel = lista.every(l => l === true);
        const osszesLe = lista.every(l => l === false)

        if (osszesFel) {
            this.statuszElem.textContent = "Gratulálok! Az összes lámpa fel lett kapcsolva!";
            this.statuszElem.className = "nyert";
            this.jatekVege=true;
        }else if (osszesLe){
            this.statuszElem.textContent = "Hát nem tudok Gratulálni! Az összes lámpa le lett kapcsolva! Vesztettél!";
            this.statuszElem.className = "vesztett";
            this.jatekVege=false;
        }
    }

    getSzomszedok(index) {
        const szomszedok = [];
        const sor = Math.floor(index / 3);
        const oszlop = index % 3;

        if (sor > 0) szomszedok.push(index - 3);
        if (sor < 2) szomszedok.push(index + 3);
        if (oszlop > 0) szomszedok.push(index - 1);
        if (oszlop < 2) szomszedok.push(index + 1);

        return szomszedok;
    }

    ujJatek() {
        const ujAllapot = [];
        for (let i = 0; i < 9; i++) {
            ujAllapot.push(Math.random() < 0.5); 
        }
        this.modell.setAllapot(ujAllapot);
        this.jatekterView.megjelenit();
        this.statuszElem.textContent = "";
        this.jatekVege=false;
    }
}
