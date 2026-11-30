document.addEventListener('DOMContentLoaded', function() {

    // Récupère le composant de la liste des patients
    const patientsList = document.getElementById('patientsList');

     // Récupère mon bouton de soumission
    const submitPatientButton = document.getElementById('submitPatient');

    // Declare une liste de patients
    const patients = [
        {
            name: 'Doe',
            firstName: 'John',
            birthDate: '1990-01-01',
            sexe: 'M',
            phone: '1234567890',
            address: '123 Main St',
            reason: 'Checkup'
        },{
            name: 'Smith',
            firstName: 'Jane',
            birthDate: '1985-05-15',
            sexe: 'F',
            phone: '0987654321',
            address: '456 Elm St',
            reason: 'Consultation'
        }
    ];

    // Affiche la liste des patients au chargement de la page
    renderPatients();
   
    submitPatientButton.addEventListener('click', function(event) {
        event.preventDefault(); // Empêche le formulaire de se soumettre par défaut
        const patientName = document.getElementById('patientName').value;
        const patientFirstName = document.getElementById('patientFirstName').value;
        const patientBirthDate = document.getElementById('patientBirthDate').value;
        const patientSexe = document.getElementById('patientSexe').value;
        const patientPhone = document.getElementById('patientPhone').value;
        const patientAddress = document.getElementById('patientAddress').value;
        const patientReason = document.getElementById('patientReason').value;

        // Ajoute le patient à la liste
        patients.push({
            name: patientName,
            firstName: patientFirstName,
            birthDate: patientBirthDate,
            sexe: patientSexe,
            phone: patientPhone,
            address: patientAddress,
            reason: patientReason
        });
        // Met à jour l'affichage de la liste des patients
        renderPatients();

        // Réinitialise le formulaire après l'ajout
        document.getElementById('patientForm').reset();

    });

    function renderPatients() {
        patientsList.innerHTML = '';
        patients.forEach(patient => {
            const patientRow = document.createElement('tr');
            patientRow.innerHTML = `
                <td>${patient.name}</td>
                <td>${patient.firstName}</td>
                <td>${patient.birthDate}</td>
                <td>${patient.sexe}</td>
                <td>${patient.phone}</td>
                <td>${patient.address}</td>
                <td>${patient.reason}</td>
            `;
            patientsList.appendChild(patientRow);
        });
    }
});