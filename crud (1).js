const db = require('./db (1)');

// ===== FONCTIONS MEDECIN =====
function addMedecin(prenom, nom, specialite, telephone, email) {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO medecin (prenom,nom,specialite,telephone,email) VALUES (?,?,?,?,?)";
        db.query(sql, [prenom, nom, specialite, telephone, email], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

function getAllMedecins() {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM medecin";
        db.query(sql, [], (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
}

function getMedecinById(id) {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM medecin WHERE id=?";
        db.query(sql, [id], (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
}

function updateMedecin(id, prenom, nom, specialite, telephone, email) {
    return new Promise((resolve, reject) => {
        const sql = "UPDATE medecin SET prenom=?,nom=?,specialite=?,telephone=?,email=? WHERE id=?";
        db.query(sql, [prenom, nom, specialite, telephone, email, id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

function deleteMedecin(id) {
    return new Promise((resolve, reject) => {
        const sql = "DELETE FROM medecin WHERE id=?";
        db.query(sql, [id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

// ===== FONCTIONS USER (SECRETAIRE) =====
function addUser(prenom, nom, login, password) {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO user (prenom,nom,login,password) VALUES (?,?,?,?)";
        db.query(sql, [prenom, nom, login, password], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
}

function verifyUser(login, password, callback) {
    const sql = "SELECT * FROM user WHERE login=? AND password=?";
    db.query(sql, [login, password], (err, results) => {
        if (err) {
            callback(false);
        } else {
            callback(results.length > 0);
        }
    });
}

module.exports = {
    // User
    addUser,
    verifyUser,
    // Medecin
    addMedecin,
    updateMedecin,
    deleteMedecin,
    getAllMedecins,
    getMedecinById
};