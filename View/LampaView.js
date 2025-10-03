export default class LampaView {
    constructor(index, szuloElem) {
        this.index = index;
        this.szuloElem = szuloElem;
        this.div = document.createElement("div");
        this.div.classList.add("lampa");

        this.div.addEventListener("click", () => {
            const esemeny = new CustomEvent("lampakivalasztva", {
                detail: this.index
            });
            window.dispatchEvent(esemeny);
        });

        this.szuloElem.appendChild(this.div);
    }

    megjelenit(ertek) {
        
        this.div.classList.remove("le","fel");
        this.div.classList.add(ertek);
    
        
    }
}
