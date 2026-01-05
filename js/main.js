const form = document.getElementById('userForm');
        const tableBody = document.getElementById('tableBody');
        const submitBtn = document.querySelector('.btn-submit');
        let users = [];
        let editingId = null;

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nom = document.getElementById('nom').value.trim();
            const prenom = document.getElementById('prenom').value.trim();
            const age = document.getElementById('age').value;

            if (nom && prenom && age) {
                if (editingId !== null) {
                    // Mode modification
                    const userIndex = users.findIndex(user => user.id === editingId);
                    if (userIndex !== -1) {
                        users[userIndex] = {
                            id: editingId,
                            nom: nom,
                            prenom: prenom,
                            age: age
                        };
                    }
                    editingId = null;
                    submitBtn.textContent = 'Envoyer';
                    submitBtn.classList.remove('update-mode');
                } else {
                    // Mode ajout
                    const user = {
                        id: Date.now(),
                        nom: nom,
                        prenom: prenom,
                        age: age
                    };
                    users.push(user);
                }

                afficherTableau();
                form.reset();
            }
        });

        function afficherTableau() {
            tableBody.innerHTML = '';

            if (users.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="4" class="empty-message">Aucune personne ajoutée</td></tr>';
                return;
            }

            users.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.nom}</td>
                    <td>${user.prenom}</td>
                    <td>${user.age}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn-edit" onclick="modifierUser(${user.id})">Modifier</button>
                            <button class="btn-delete" onclick="supprimerUser(${user.id})">Supprimer</button>
                        </div>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        }

        function modifierUser(id) {
            const user = users.find(user => user.id === id);
            if (user) {
                document.getElementById('nom').value = user.nom;
                document.getElementById('prenom').value = user.prenom;
                document.getElementById('age').value = user.age;
                editingId = id;
                submitBtn.textContent = 'Mettre à jour';
                submitBtn.classList.add('update-mode');
                document.getElementById('nom').focus();
                
                // Scroll vers le formulaire sur mobile
                document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        function supprimerUser(id) {
            if (confirm('Êtes-vous sûr de vouloir supprimer cette personne ?')) {
                users = users.filter(user => user.id !== id);
                if (editingId === id) {
                    editingId = null;
                    form.reset();
                    submitBtn.textContent = 'Envoyer';
                    submitBtn.classList.remove('update-mode');
                }
                afficherTableau();
            }
        }