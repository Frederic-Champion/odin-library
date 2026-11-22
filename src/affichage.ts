import type { Livre } from "./livre";

const ICONE_POUBELLE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`;

export function afficherBibliotheque(listeLivre: HTMLTableSectionElement, bibliotheque: Livre[]) {
  listeLivre.innerHTML = "";

  for (const livre of bibliotheque) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    const tdAuteur = document.createElement("td");
    const tdPages = document.createElement("td");
    const tdCaseLu = document.createElement("td");
    const etiquette = document.createElement("label");
    const caseLu = document.createElement("input");
    const tdBtnSup = document.createElement("td");
    const btnSup = document.createElement("button");

    th.textContent = livre.titre;
    th.scope = "row";
    tdAuteur.textContent = livre.auteur;
    tdPages.textContent = String(livre.pages);

    btnSup.innerHTML = ICONE_POUBELLE;
    btnSup.setAttribute("aria-label", `Supprimer ${livre.titre}`);
    btnSup.setAttribute("data-id", livre.id);
    btnSup.setAttribute("data-action", "supprimer");
    tdBtnSup.append(btnSup);
    tdBtnSup.classList.add("bouton");

    caseLu.type = "checkbox";
    caseLu.checked = livre.lu;
    caseLu.setAttribute("data-id", livre.id);
    caseLu.setAttribute("data-action", "check");

    etiquette.append(caseLu, livre.lu ? "Lu" : "À lire");
    tdCaseLu.append(etiquette);

    tr.append(th, tdAuteur, tdPages, tdCaseLu, tdBtnSup);
    listeLivre.appendChild(tr);
  }
}
