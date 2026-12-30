function filtrer(categorie) {
    let cartes = document.querySelectorAll('.carte');
    cartes.forEach(carte => {
        if (categorie === 'tout' || carte.classList.contains(categorie)) {
            carte.style.display = 'block';
        } else {
            carte.style.display = 'none';
        }
    });
}

function reserver(event) {
    event.preventDefault();
    let nom = document.getElementById('nom').value;
    let date = document.getElementById('date').value;
    let personnes = document.getElementById('personnes').value;

    document.getElementById('confirmation').textContent =
        `Merci ${nom} ! Ta table pour ${personnes} personne(s) le ${date} est réservée. À très vite !`;
    document.getElementById('confirmation').style.color = 'green';
    document.getElementById('confirmation').style.fontWeight = 'bold';
}