// TP3 · Partie B : la liste de tâches
// Votre code ici

// Étape 6 : Accueillir l'utilisateur

const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

const bienvenue = document.querySelector("#bienvenue");

if (!username || username.trim() === "") {
    window.location.href = "login.html";
} else {
    bienvenue.textContent = `Bienvenue, ${username} !`;
}


// Sélectionner les éléments HTML

const formTache = document.querySelector("#form-tache");
const nouvelleTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");

const boutonsFiltres = document.querySelectorAll(".filtre");


// Tableau des tâches

let taches = [];
let filtreActuel = "toutes";


// Étape 7 : Charger les tâches avec fetch

async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");

        if (!reponse.ok) {
            throw new Error("Erreur de chargement");
        }

        taches = await reponse.json();

        afficherTaches();

    } catch (erreur) {
        message.textContent = "Impossible de charger les tâches.";
        message.classList.add("erreur");

    } finally {
        chargement.hidden = true;
    }
}


// Étape 8 : Afficher les tâches

function afficherTaches() {
    liste.innerHTML = "";

    const tachesAffichees = taches
        .map((tache, index) => ({ ...tache, index }))
        .filter(tache => {
            if (filtreActuel === "afaire") {
                return !tache.terminee;
            }

            if (filtreActuel === "terminees") {
                return tache.terminee;
            }

            return true;
        });

    tachesAffichees.forEach(tache => {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tache.terminee;
        checkbox.dataset.index = tache.index;

        const span = document.createElement("span");
        span.textContent = tache.texte;

        if (tache.terminee) {
            li.classList.add("terminee");
        }

        li.appendChild(checkbox);
        li.appendChild(span);

        liste.appendChild(li);
    });

    // Étape 11 : Compter les tâches terminées

    const nbTerminees = taches.reduce(
        (total, t) => total + (t.terminee ? 1 : 0),
        0
    );

    compteur.textContent =
        `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}


// Étape 9 : Ajouter une tâche

formTache.addEventListener("submit", (e) => {
    e.preventDefault();

    const texte = nouvelleTache.value.trim();

    if (texte === "") {
        return;
    }

    const existe = taches.find(tache =>
        tache.texte.toUpperCase() === texte.toUpperCase()
    );

    if (existe) {
        message.textContent = "Cette tâche existe déjà.";
        message.classList.add("erreur");
        return;
    }

    taches.push({
        texte: texte,
        terminee: false
    });

    nouvelleTache.value = "";

    message.classList.remove("erreur");
    message.textContent = "Tâche ajoutée ✔";

    afficherTaches();

    setTimeout(() => {
        message.textContent = "";
    }, 2000);
});


// Étape 10 : Cocher ou décocher une tâche

liste.addEventListener("change", (e) => {

    if (e.target.type === "checkbox") {

        const index = e.target.dataset.index;

        taches[index].terminee = e.target.checked;

        afficherTaches();
    }
});


// Étape 12 : Filtrer les tâches

boutonsFiltres.forEach(bouton => {

    bouton.addEventListener("click", () => {

        filtreActuel = bouton.dataset.filtre;

        boutonsFiltres.forEach(b => {
            b.classList.remove("actif");
        });

        bouton.classList.add("actif");

        afficherTaches();
    });
});


// Bonus : Déconnexion

const deconnexion = document.querySelector("#deconnexion");

deconnexion.addEventListener("click", (e) => {
    e.preventDefault();

    message.textContent = `À bientôt, ${username} !`;

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1000);
});


// Lancement du chargement

if (username && username.trim() !== "") {
    chargerTaches();
}
