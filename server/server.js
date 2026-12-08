const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/patients', (req, res) => {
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

  res.json(patients)
}) 

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})