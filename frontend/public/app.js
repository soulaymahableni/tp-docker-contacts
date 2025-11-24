// app.js

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const list = document.getElementById('contacts-list');

  if (!form || !list) return; // sécurité si les éléments n'existent pas

  // Fonction pour récupérer les contacts depuis le backend
  async function fetchContacts() {
    try {
      const res = await fetch('/api/contacts');
      if (!res.ok) throw new Error('Erreur fetch');
      const data = await res.json();
      list.innerHTML = ''; // vider la liste
      data.forEach(c => {
        const li = document.createElement('li');
        li.textContent = `${c.name} — ${c.email}`;
        list.appendChild(li);
      });
    } catch (err) {
      console.error(err);
      list.innerHTML = '<li>Impossible de charger les contacts.</li>';
    }
  }

  // Événement sur la soumission du formulaire
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !email) return alert('Nom et email requis');

    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name, email })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Erreur ajout');
      }

      form.reset();   // vider le formulaire après ajout
      fetchContacts(); // rafraîchir la liste
    } catch (err) {
      console.error(err);
      alert('Erreur lors de l\'ajout du contact : ' + err.message);
    }
  });

  // Appel initial pour afficher les contacts existants
  fetchContacts();
});
