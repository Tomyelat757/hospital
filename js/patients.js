// Déclare la liste des patients à l'extérieur pour qu'elle soit accessible partout
let patients = [
    {
        name: 'Doe',
        firstName: 'John',
        birthDate: '1990-01-01',
        sexe: 'M',
        phone: '1234567890',
        address: '123 Main St',
        reason: 'Checkup',
        statut: 'En attente'
    },
    {
        name: 'Smith',
        firstName: 'Jane',
        birthDate: '1985-05-15',
        sexe: 'F',
        phone: '0987654321',
        address: '456 Elm St',
        reason: 'Consultation',
        statut: 'En attente'
    },
    {
        name: 'Elat',
        firstName: 'Trésor',
        birthDate: '2007-12-08',
        sexe: 'M',
        phone: '651547872',
        address: '347 rtd lt',
        reason: 'Visite',
        statut: 'En attente'
    }
];

document.addEventListener('DOMContentLoaded', function () {
    const submitPatientButton = document.getElementById('submitPatient');

    // Affiche la liste des patients au chargement de la page
    renderPatients();

    submitPatientButton.addEventListener('click', function (event) {
        event.preventDefault(); // Empêche le formulaire de recharger la page

        // Récupère les valeurs du formulaire
        const newPatient = {
            name: document.getElementById('patientName').value,
            firstName: document.getElementById('patientFirstName').value,
            birthDate: document.getElementById('patientBirthDate').value,
            sexe: document.getElementById('patientSexe').value,
            phone: document.getElementById('patientPhone').value,
            address: document.getElementById('patientAddress').value,
            reason: document.getElementById('patientReason').value,
            statut: 'En attente' // Statut par défaut
        };

        // Ajoute le patient à la liste
        patients.push(newPatient);

        // Met à jour l'affichage et réinitialise le formulaire
        renderPatients();
        document.getElementById('patientForm').reset();
    });
});

// Fonction pour afficher les patients dans le tableau HTML
function renderPatients() {
    const patientsList = document.getElementById("patientsList");
    patientsList.innerHTML = "";
    patients.forEach((patient, index) => {
        const patientRow = document.createElement('tr');
        patientRow.innerHTML = `
            <td>${patient.name}</td>
            <td>${patient.firstName}</td>
            <td>${patient.birthDate}</td>
            <td>${patient.sexe}</td>
            <td>${patient.phone}</td>
            <td>${patient.address}</td>
            <td>${patient.reason}</td>
            <td><strong>${patient.statut}</strong></td>
            <td>
                <button class="btn-solid theme-success btn-sm" onclick="validerPatient(${index})"><i class="bi bi-check-circle"></i></button>
                <button class="btn-solid theme-warning btn-sm" onclick="refuserPatient(${index})"><i class="bi bi-x-circle"></i></button>
                <button class="btn-solid theme-danger btn-sm" onclick="supprimerPatient(${index})"><i class="bi bi-trash"></i></button>
            </td>
        `;
        patientsList.appendChild(patientRow);
    });
}

// Fonction pour supprimer un patient via son index
function supprimerPatient(index) {
    const confirmation = confirm("Voulez-vous vraiment supprimer ce dossier patient ?");
    if (confirmation) {
        patients.splice(index, 1); // Retire 1 élément à la position 'index'
        renderPatients();
        alert("Dossier supprimé avec succès !");
    }
}

// Fonction pour valider un patient
function validerPatient(index) {
    patients[index].statut = "Validé";
    renderPatients(); // Met à jour l'affichage pour voir le nouveau statut
    alert("Patient validé avec succès !");
}

// Fonction pour refuser un patient
function refuserPatient(index) {
    patients[index].statut = "Refusé";
    renderPatients();
    alert("Patient refusé !");
}
