const container = document.querySelector(".container");

for (let row = 0; row < 16; row++) {
    container.appendChild(
    Object.assign(document.createElement('div'), { id: `row${row+1}`, className:"row"})
    );
    for (let col = 0; col < 16; col++) {
        const div = Object.assign(document.createElement('div'), { id: `col${col+1}`, className: "column", textContent: `${col+1}` });
        document.querySelector(`#row${row+1}`).appendChild(div);
        div.addEventListener("mouseenter", () => {
            div.style.backgroundColor = 'red';
        });
        div.addEventListener("mouseleave", () => {
            div.style.backgroundColor = 'transparent';
        });
    }
}

const wasd = document.querySelector(".wasd");

for (let row = 0; row < 3; row++){
        wasd.appendChild(Object.assign(document.createElement('div'), { id: `row${row+1}`, className:"row"}));
    for (let col = 0; col < 3; col++){
        const div = Object.assign(document.createElement('div'), { id: `col${col+1}`, className: "column", textContent: `${col+1}` });
        document.querySelector(`.wasd > #row${row+1}`).appendChild(div);
    }
}