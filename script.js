// Produits fictifs (à adapter)
const produits = [
  { id: 1, nom: "Article 1", prix: 25, img: "https://via.placeholder.com/100?text=1" },
  { id: 2, nom: "Article 2", prix: 40, img: "https://via.placeholder.com/100?text=2" },
  { id: 3, nom: "Article 3", prix: 18, img: "https://via.placeholder.com/100?text=3" },
];

// Panier (stocké en mémoire seulement)
let panier = [];

// Afficher les produits
function afficherProduits() {
  const div = document.getElementById("produits");
  div.innerHTML = produits.map(p => `
    <div class="produit">
      <img src="${p.img}" alt="${p.nom}">
      <h3>${p.nom}</h3>
      <p>${p.prix} €</p>
      <button data-id="${p.id}">Ajouter au panier</button>
    </div>
  `).join("");
}

// Ajouter au panier
function ajouterAuPanier(id) {
  const produit = produits.find(p => p.id == id);
  if (!produit) return;
  panier.push(produit);
  afficherPanier();
  mettreAJourCompteur();
}

// Afficher le panier
function afficherPanier() {
  const ul = document.getElementById("liste-panier");
  const total = document.getElementById("total");
  const totalPrix = panier.reduce((s, p) => s + p.prix, 0);

  const lis = panier.map(p =>
    `<li>${p.nom} – ${p.prix} €</li>`
  );

  ul.innerHTML = lis.join("");
  total.innerText = totalPrix.toFixed(2);
}

// Compteur du panier (bouton)
function mettreAJourCompteur() {
  document.getElementById("btn-panier").innerText = `Panier (${panier.length})`;
}

// Ouvrir/Fermer panier
function togglePanier() {
  const panierEl = document.getElementById("aside-panier");
  panierEl.classList.toggle("active");
}

// --- ÉVÉNEMENTS ---

document.addEventListener("DOMContentLoaded", () => {
  afficherProduits();
  afficherPanier();

  // Ajouter au panier
  document.getElementById("produits").addEventListener("click", e => {
    if (e.target.tagName === "BUTTON") {
      const id = e.target.dataset.id;
      ajouterAuPanier(id);
    }
  });

  // Bouton panier
  document.getElementById("btn-panier").addEventListener("click", () => {
    togglePanier();
  });

  // Fermer panier
  document.getElementById("btn-fermer").addEventListener("click", () => {
    document.getElementById("aside-panier").classList.remove("active");
  });
});