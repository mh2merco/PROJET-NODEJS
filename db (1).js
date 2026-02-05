const mysql = require('mysql2');

// Base de données simulée
const mockDatabase = {
  user: [
    { id: 1, prenom: 'Admin', nom: 'Système', login: 'admin', password: 'admin123' }
  ],
  medecin: []
};

const co = {
  query: function(sql, params = [], callback) {
    // Simuler la base de données
    setTimeout(() => {
      try {
        if (sql.includes('SELECT * FROM user WHERE login') && sql.includes('password')) {
          const results = mockDatabase.user.filter(u => 
            u.login === params[0] && u.password === params[1]
          );
          callback(null, results);
        } else if (sql.includes('SELECT * FROM user')) {
          callback(null, mockDatabase.user);
        } else if (sql.includes('INSERT INTO user')) {
          const newUser = { 
            id: mockDatabase.user.length + 1,
            prenom: params[0],
            nom: params[1],
            login: params[2],
            password: params[3]
          };
          mockDatabase.user.push(newUser);
          callback(null, { insertId: newUser.id });
        } else if (sql.includes('SELECT * FROM medecin WHERE id')) {
          const results = mockDatabase.medecin.filter(m => m.id === parseInt(params[0]));
          callback(null, results);
        } else if (sql.includes('SELECT * FROM medecin')) {
          callback(null, mockDatabase.medecin);
        } else if (sql.includes('INSERT INTO medecin')) {
          const newMedecin = {
            id: mockDatabase.medecin.length + 1,
            prenom: params[0],
            nom: params[1],
            specialite: params[2],
            telephone: params[3],
            email: params[4]
          };
          mockDatabase.medecin.push(newMedecin);
          callback(null, { insertId: newMedecin.id });
        } else if (sql.includes('UPDATE medecin')) {
          const id = parseInt(params[params.length - 1]);
          const idx = mockDatabase.medecin.findIndex(m => m.id === id);
          if (idx !== -1) {
            mockDatabase.medecin[idx] = {
              id: id,
              prenom: params[0],
              nom: params[1],
              specialite: params[2],
              telephone: params[3],
              email: params[4]
            };
            console.log('✓ Médecin mis à jour');
          }
          callback(null, { affectedRows: idx !== -1 ? 1 : 0 });
        } else if (sql.includes('DELETE FROM medecin')) {
          const id = parseInt(params[0]);
          const idx = mockDatabase.medecin.findIndex(m => m.id === id);
          if (idx !== -1) {
            mockDatabase.medecin.splice(idx, 1);
            console.log('✓ Médecin supprimé');
          }
          callback(null, { affectedRows: idx !== -1 ? 1 : 0 });
        } else {
          // Cas par défaut
          callback(null, []);
        }
      } catch (err) {
        callback(err);
      }
    }, 100);
  },
  connect: function(callback) {
    console.log('✓ Connecté à la base de données (simulée).');
    callback(null);
  }
};

module.exports = co;