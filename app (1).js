const crud = require('./crud (1)');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let isConnected = false;
let currentUser = null;
let closed = false;

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function question(query) {
  return new Promise((resolve) => {
    if (closed) {
      resolve('');
    } else {
      rl.question(query, resolve);
    }
  });
}

rl.on('close', () => {
  closed = true;
});


async function showMainMenu() {
  let running = true;
  
  while (running && !closed) {
    console.clear();
    console.log('\n====== GESTION DES RENDEZ-VOUS MÉDICAUX ======\n');
    
    if (!isConnected) {
      console.log('1. Se connecter');
      console.log('2. Quitter');
      const choice = await question('\nChoisissez une option: ');
      
      if (choice === '1') {
        await login();
      } else if (choice === '2' || closed) {
        console.log('\nAu revoir!');
        process.exit(0);
      } else {
        console.log('Option invalide');
        await sleep(1500);
      }
    } else {
      console.log(`Connecté en tant que: ${currentUser.prenom} ${currentUser.nom}\n`);
      console.log('1. Gérer les médecins');
      console.log('2. Se déconnecter');
      console.log('3. Quitter');
      const choice = await question('\nChoisissez une option: ');
      
      if (choice === '1') {
        await showMedecinMenu();
      } else if (choice === '2') {
        isConnected = false;
        currentUser = null;
        console.log('\nDéconnexion réussie');
        await sleep(1500);
      } else if (choice === '3' || closed) {
        console.log('\nAu revoir!');
        process.exit(0);
      } else {
        console.log('Option invalide');
        await sleep(1500);
      }
    }
  }
}


async function login() {
  console.clear();
  console.log('\n====== CONNEXION SECRÉTAIRE ======\n');
  const loginInput = await question('Login: ');
  const password = await question('Mot de passe: ');
  
  const db = require('./db (1)');
  const sql = "SELECT * FROM user WHERE login=? AND password=?";
  
  return new Promise((resolve) => {
    db.query(sql, [loginInput, password], async (err, results) => {
      if (!err && results && results.length > 0) {
        currentUser = results[0];
        isConnected = true;
        console.log('\n✓ Connexion réussie!');
        await sleep(1500);
        resolve();
      } else {
        console.log('\n✗ Identifiants incorrects');
        await sleep(1500);
        resolve();
      }
    });
  });
}

async function showMedecinMenu() {
  let inMenu = true;
  
  while (inMenu && !closed) {
    console.clear();
    console.log('\n====== GESTION DES MÉDECINS ======\n');
    console.log('1. Ajouter un médecin');
    console.log('2. Afficher tous les médecins');
    console.log('3. Modifier un médecin');
    console.log('4. Supprimer un médecin');
    console.log('5. Retour au menu principal');
    
    const choice = await question('\nChoisissez une option: ');
    
    if (choice === '1') {
      await addMedecinForm();
    } else if (choice === '2') {
      await displayAllMedecins();
    } else if (choice === '3') {
      await updateMedecinForm();
    } else if (choice === '4') {
      await deleteMedecinForm();
    } else if (choice === '5') {
      inMenu = false;
    } else {
      console.log('Option invalide');
      await sleep(1500);
    }
  }
}


async function addMedecinForm() {
  console.clear();
  console.log('\n====== AJOUTER UN MÉDECIN ======\n');
  
  const prenom = await question('Prénom: ');
  const nom = await question('Nom: ');
  const specialite = await question('Spécialité: ');
  const telephone = await question('Téléphone: ');
  const email = await question('Email: ');
  
  try {
    await crud.addMedecin(prenom, nom, specialite, telephone, email);
    console.log('✓ Médecin ajouté avec succès!');
  } catch (err) {
    console.log('✗ Erreur:', err.message);
  }
  await sleep(1500);
}

async function displayAllMedecins() {
  console.clear();
  console.log('\n====== LISTE DES MÉDECINS ======\n');
  
  try {
    const results = await crud.getAllMedecins();
    if (!results || results.length === 0) {
      console.log('Aucun médecin enregistré');
    } else {
      console.table(results);
    }
  } catch (err) {
    console.log('✗ Erreur:', err.message);
  }
  
  await question('\nAppuyez sur Entrée pour continuer...');
}

async function updateMedecinForm() {
  console.clear();
  console.log('\n====== MODIFIER UN MÉDECIN ======\n');
  
  try {
    const results = await crud.getAllMedecins();
    if (!results || results.length === 0) {
      console.log('Aucun médecin enregistré');
      await sleep(1500);
      return;
    }
    
    console.log('Médecins disponibles:');
    results.forEach(m => {
      console.log(`ID: ${m.id} - ${m.prenom} ${m.nom}`);
    });
    
    const id = await question('\nEntrez l\'ID du médecin à modifier: ');
    const prenom = await question('Nouveau prénom: ');
    const nom = await question('Nouveau nom: ');
    const specialite = await question('Nouvelle spécialité: ');
    const telephone = await question('Nouveau téléphone: ');
    const email = await question('Nouvel email: ');
    
    await crud.updateMedecin(parseInt(id), prenom, nom, specialite, telephone, email);
    console.log('✓ Médecin modifié avec succès!');
  } catch (err) {
    console.log('✗ Erreur:', err.message);
  }
  await sleep(1500);
}

async function deleteMedecinForm() {
  console.clear();
  console.log('\n====== SUPPRIMER UN MÉDECIN ======\n');
  
  try {
    const results = await crud.getAllMedecins();
    
    results.forEach(m => {
      console.log(`ID: ${m.id} - ${m.prenom} ${m.nom}`);
    });
    
    const id = await question('\nEntrez l\'ID du médecin à supprimer: ');
    const confirm = await question('Êtes-vous sûr? (oui/non): ');
    
    if (confirm.toLowerCase() === 'oui') {
      await crud.deleteMedecin(parseInt(id));
      console.log('✓ Médecin supprimé avec succès!');
    } else {
      console.log('Suppression annulée');
    }
  } catch (err) {
    console.log('✗ Erreur:', err.message);
  }
  await sleep(1500);
}


// Démarrage de l'application
console.log('Initialisation...');
setTimeout(() => {
  showMainMenu();
}, 1000);
