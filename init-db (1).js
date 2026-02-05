const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: ''
});

connection.connect((err) => {
  if (err) {
    console.log('❌ Erreur de connexion:', err.message);
    console.log('\n⚠️  Assurez-vous que MySQL est en cours d\'exécution');
    process.exit(1);
  }

  console.log('✓ Connecté à MySQL');

  // Créer la base de données
  connection.query('CREATE DATABASE IF NOT EXISTS nodejs', (err) => {
    if (err) {
      console.log('❌ Erreur création DB:', err.message);
      connection.end();
      process.exit(1);
    }
    console.log('✓ Base de données nodejs créée');

    // Sélectionner la base de données
    connection.query('USE nodejs', (err) => {
      if (err) {
        console.log('❌ Erreur:', err.message);
        connection.end();
        process.exit(1);
      }

      // Créer la table user
      const userTable = `
        CREATE TABLE IF NOT EXISTS user (
          id INT AUTO_INCREMENT PRIMARY KEY,
          prenom VARCHAR(50) NOT NULL,
          nom VARCHAR(50) NOT NULL,
          login VARCHAR(50) UNIQUE NOT NULL,
          password VARCHAR(50) NOT NULL
        )
      `;

      connection.query(userTable, (err) => {
        if (err) {
          console.log('❌ Erreur création table user:', err.message);
          connection.end();
          process.exit(1);
        }
        console.log('✓ Table user créée');

        // Créer la table medecin
        const medecinTable = `
          CREATE TABLE IF NOT EXISTS medecin (
            id INT AUTO_INCREMENT PRIMARY KEY,
            prenom VARCHAR(50) NOT NULL,
            nom VARCHAR(50) NOT NULL,
            specialite VARCHAR(100) NOT NULL,
            telephone VARCHAR(20),
            email VARCHAR(100)
          )
        `;

        connection.query(medecinTable, (err) => {
          if (err) {
            console.log('❌ Erreur création table medecin:', err.message);
            connection.end();
            process.exit(1);
          }
          console.log('✓ Table medecin créée');

          // Insérer les données de test
          connection.query('TRUNCATE TABLE user', (err) => {
            if (err) console.log('Info:', err.message);

            const insertUser = `
              INSERT INTO user (prenom, nom, login, password) 
              VALUES ('Merco', 'Mh2', 'merco', '123456')
            `;

            connection.query(insertUser, (err) => {
              if (err) {
                console.log('Erreur insertion user:', err.message);
              } else {
                console.log('✓ Secrétaire de test insérée (merco/123456)');
              }

              connection.query('TRUNCATE TABLE medecin', (err) => {
                if (err) console.log('Info:', err.message);

                const insertMedecins = `
                  INSERT INTO medecin (prenom, nom, specialite, telephone, email) 
                  VALUES 
                  ('Demba', 'Diallo', 'Cardiologie', '06 12 34 56 78', 'demba.diallo@hopital.sn'),
                  ('Aïssa', 'Ly', 'Dermatologie', '06 87 65 43 21', 'aissa.ly@hopital.sn'),
                  ('Moussa', 'Ba', 'Neurologie', '06 23 45 67 89', 'moussa.ba@hopital.sn')
                `;

                connection.query(insertMedecins, (err) => {
                  if (err) {
                    console.log('❌ Erreur insertion médecins:', err.message);
                  } else {
                    console.log('✓ Médecins de test insérés');
                  }

                  console.log('\n✅ Base de données initialisée avec succès!\n');
                  connection.end();
                  process.exit(0);
                });
              });
            });
          });
        });
      });
    });
  });
});
