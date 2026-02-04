const container = document.querySelector(".container");

for (let row = 0; row < 16; row++) {
    container.appendChild(
    Object.assign(document.createElement('div'), { id: `row${row+1}`, className:"row"})
    );
    for (let col = 0; col < 16; col++) {
        document.querySelector(`#row${row+1}`).appendChild(
        Object.assign(document.createElement('div'), { id: `col${col+1}`, className: "column", textContent: `${col+1}` })
        );
    }
}