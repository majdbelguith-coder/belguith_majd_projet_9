const symboles = ['🍎', '🚗', '⚽', '⭐', '🔥', '🎵', '🍕', '🐱'];
const plateau = document.getElementById('plateau');
const niveau = document.getElementById('niveau');
const btnCommencer = document.getElementById('btn-commencer');
const tempsEl = document.getElementById('temps');
const coupsEl = document.getElementById('coups');
const msgEl = document.getElementById('message');

let c1 = null, c2 = null, bloque = false;
let coups = 0, trouvees = 0, paires = 4;
let temps = 0, timer = null, lance = false;

function demarrer() {
    clearInterval(timer);
    temps = 0;
    lance = false;
    tempsEl.textContent = 0;
    coups = 0;
    coupsEl.textContent = 0;
    trouvees = 0;
    c1 = null;
    c2 = null;
    bloque = false;
    msgEl.textContent = '';
    plateau.innerHTML = '';

    paires = Number(niveau.value);
    let cartes = [];
    for (let i = 0; i < paires; i++) {
        cartes.push(symboles[i], symboles[i]);
    }
    cartes.sort(() => Math.random() - 0.5);

    cartes.forEach(sym => {
        const div = document.createElement('div');
        div.className = 'carte';
        div.textContent = '?';

        div.onclick = () => {
            if (bloque || div.classList.contains('ouverte') || div.classList.contains('trouvee')) return;

            if (!lance) {
                lance = true;
                timer = setInterval(() => {
                    temps++;
                    tempsEl.textContent = temps;
                }, 1000);
            }

            div.textContent = sym;
            div.classList.add('ouverte');

            if (!c1) {
                c1 = div;
            } else {
                c2 = div;
                coups++;
                coupsEl.textContent = coups;
                verifier();
            }
        };

        plateau.appendChild(div);
    });
}

function verifier() {
    if (c1.textContent === c2.textContent) {
        c1.classList.replace('ouverte', 'trouvee');
        c2.classList.replace('ouverte', 'trouvee');
        c1 = null;
        c2 = null;
        trouvees++;

        if (trouvees === paires) {
            clearInterval(timer);
            msgEl.textContent = 'Bravo ! ' + coups + ' coups en ' + temps + 's';
        }
    } else {
        bloque = true;
        setTimeout(() => {
            c1.textContent = '?';
            c2.textContent = '?';
            c1.classList.remove('ouverte');
            c2.classList.remove('ouverte');
            c1 = null;
            c2 = null;
            bloque = false;
        }, 700);
    }
}

btnCommencer.onclick = demarrer;
niveau.onchange = demarrer;
demarrer();