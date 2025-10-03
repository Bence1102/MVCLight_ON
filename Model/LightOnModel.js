export default class LightOnModel{
    constructor(lampakSzama) {
        this.lista = [];
        for (let i = 0; i < lampakSzama; i++) {
            this.lista.push(Math.random()<0.5);
        }
    }
    getLista() {
        return this.lista;
    }
    getLekapcsoltDb() {
        let db = 0;
        for (let i = 0; i < this.lista.length; i++) {
            if (this.lista[i] === false) {
                db++;
            }
        }
        return db;
    }
    getAllapotSzoveg() {
        let szoveg = "";
        for (let i = 0; i < this.lista.length; i++) {
            if (this.lista[i] === true) {
                szoveg += "fel";
            } else {
                szoveg += "le";
            }
            if (i < this.lista.length - 1) {
                szoveg += ",";
            }
        }
        return szoveg;
    }
    kapcsolLampa(index) {
        if (index >= 0 && index < this.lista.length) {
            this.lista[index] = !this.lista[index];
            return true;
        }
        return false;
    }
    setAllapot(ujAllapot) {
        if (ujAllapot.length === this.lista.length) {
            this.lista = ujAllapot;
            return true;
        }
        return false;
    }
}


   