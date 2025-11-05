// =======================================================
// PARTIE I & II : VARIABLES GLOBALES (Q7, Q10)
// =======================================================

// Q7 : Variable pour la longueur, initialisée par défaut
let passwordLength = 12;

// Q10 : Variables booléennes pour les options, initialisées par défaut
let includeUppercase = true;
let includeNumbers = false;
let includeSymbols = false;

// Constantes des ensembles de caractères (Q11)
const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// =======================================================
// PARTIE I : CONTRÔLE DE LA LONGUEUR (Q7)
// =======================================================

/**
 * Q7 : Met à jour la variable globale passwordLength en fonction de l'input.
 */
function setPasswordLength() {
  // Récupération de la valeur de l'input number
  const lengthInput = document.getElementById("length-input");

  // S'assurer que la valeur est un nombre et qu'elle respecte les limites
  const newLength = parseInt(lengthInput.value);

  // Mise à jour de la variable globale
  if (!isNaN(newLength) && newLength >= 8 && newLength <= 32) {
    passwordLength = newLength;
  } else {
    // Optionnel : remettre l'input à la valeur max/min si l'utilisateur saisit n'importe quoi
    lengthInput.value = passwordLength;
  }
}

// =======================================================
// PARTIE II : CONTRÔLE DES OPTIONS (Q10)
// =======================================================

/**
 * Q10 : Met à jour les variables booléennes globales en fonction de l'état des checkboxes.
 */
function updateOptions() {
  // Lecture de l'état "checked" des inputs
  includeUppercase = document.getElementById("include-uppercase").checked;
  includeNumbers = document.getElementById("include-numbers").checked;
  includeSymbols = document.getElementById("include-symbols").checked;
}

// =======================================================
// PARTIE I & II : FONCTION DE GÉNÉRATION PRINCIPALE (Q4, Q5, Q8, Q12, Q13)
// =======================================================

/**
 * Q4, Q5, Q8, Q12, Q13 : Génère un mot de passe en fonction des options et de la longueur.
 */
function generatePassword() {
  // --- Q12 : Construction de la chaîne source dynamique ---

  // Commence toujours par les minuscules (chaîne de base)
  let allCharacters = lowerCaseChars;

  // Ajout des options si les variables booléennes sont TRUE
  if (includeUppercase) {
    allCharacters += upperCaseChars;
  }
  if (includeNumbers) {
    allCharacters += numberChars;
  }
  if (includeSymbols) {
    allCharacters += symbolChars;
  }

  // Sécurité : vérifier qu'il y a des caractères à choisir
  if (allCharacters.length === 0) {
    document.getElementById("password-display").innerHTML =
      "ERREUR : Aucune option de caractère n'est sélectionnée.";
    document.getElementById("strength-display").innerHTML = "N/A";
    return;
  }

  // --- Q8 & Q13 : Boucle de génération ---
  let password = "";

  // Boucle 'passwordLength' fois (Q8)
  for (let i = 0; i < passwordLength; i++) {
    // Choix d'un index aléatoire dans la chaîne dynamique 'allCharacters' (Q13)
    const randomIndex = Math.floor(Math.random() * allCharacters.length);

    // Ajout du caractère correspondant à l'index
    password += allCharacters[randomIndex];
  }

  // Affichage du mot de passe final (Q4)
  document.getElementById("password-display").innerHTML = password;

  // --- Q16 : Mise à jour de l'affichage de la force ---
  checkPasswordStrength(password);
}

// =======================================================
// PARTIE III : SÉCURITÉ ET UX (Q15, Q16)
// =======================================================

/**
 * Q15 : Évalue la force du mot de passe généré.
 * @param {string} password - Le mot de passe à évaluer.
 */
function checkPasswordStrength(password) {
  let strength = "Faible";
  let color = "red";

  // Q15 : Compter le nombre d'options utilisées
  let optionsCount = 0;
  if (includeUppercase) optionsCount++;
  if (includeNumbers) optionsCount++;
  if (includeSymbols) optionsCount++;

  // Logique de force (simplifiée)
  if (password.length >= 16 && optionsCount >= 3) {
    // Fort : Longueur >= 16 ET au moins 3 options utilisées
    strength = "Fort";
    color = "green";
  } else if (password.length >= 10 && optionsCount >= 2) {
    // Moyen : Longueur >= 10 ET au moins 2 options utilisées
    strength = "Moyen";
    color = "orange";
  }
  // Sinon, reste "Faible" (défini au début)

  // Q16 : Mise à jour de l'affichage de la force et de la couleur
  const strengthDisplay = document.getElementById("strength-display");
  strengthDisplay.innerHTML = strength;
  strengthDisplay.style.color = color;
}

// Initialisation au chargement de la page pour les variables
// S'assurer que les options et la longueur sont correctement lues au départ
setPasswordLength();
updateOptions();
