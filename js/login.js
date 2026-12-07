// TP3 · Partie A : la page de connexion
// Votre code ici
// Étape 1 : Sélectionner les éléments
const formulaire = document.querySelector("#formulaire");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

// Vérifier que le mot de passe contient au moins 8 caractères
const longueurValide = password => password.length >= 8;


// Étape 2 : Vérifier le mot de passe pendant la saisie
password.addEventListener("input", () => {
    if (!longueurValide(password.value)) {
        erreurPassword.textContent =
            "Le mot de passe doit contenir au moins 8 caractères.";
    } else {
        erreurPassword.textContent = "";
    }
});


// Étape 3 : Vérifier les champs
function verifierSaisie(username, password) {
    if (username.trim() === "" || password.trim() === "") {
        throw new Error("Veuillez remplir tous les champs.");
    }

    if (!longueurValide(password)) {
        throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
    }
}


// Étape 4 : Simuler le serveur avec une Promise
function verifierConnexion(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (password === MOT_DE_PASSE) {
                resolve(true);
            } else {
                reject(new Error(
                    "Nom d'utilisateur ou mot de passe incorrect."
                ));
            }
        }, 1500);
    });
}


// Étape 5 : Connexion avec async / await
formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();

    message.textContent = "";

    try {
        verifierSaisie(username.value, password.value);

        bouton.disabled = true;
        bouton.textContent = "Connexion...";

        await verifierConnexion(username.value, password.value);

        window.location.href =
            `todo.html?username=${encodeURIComponent(username.value.trim())}`;

    } catch (erreur) {
        message.textContent = erreur.message;

    } finally {
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});
