// Fichier fabriqué par construire.js : ne pas modifier
// ---------- Calculs purs (sans écran) : réutilisables pour la vraie application ----------
let MAINTENANT = '2026-12-05T12:00';
const heures = (d) => (new Date(MAINTENANT) - new Date(d)) / 36e5;
const jours = (d) => Math.floor(heures(d) / 24);
const somme = (l, f) => l.reduce((s, x) => s + f(x), 0);

function donneesFictives() {
  let n = 0;
  const l = (o) => Object.assign({ id: 'L' + (++n) }, o);
  const S = {
    reglages: { delaiH: 72, plafond: 50000, creditPerteJ: 60, reservePct: 20 },
    personnes: [
      { id: 'D', nom: 'Désiré', role: 'financeur' }, { id: 'A', nom: 'Augustin', role: 'associe' },
      { id: 'V1', nom: 'Vendeur 1', role: 'vendeur' }, { id: 'V2', nom: 'Vendeur 2', role: 'vendeur' }],
    // FCFA pour 1 unité. Euro : parité fixe. Dollar : cours variable, saisi par Désiré (indicatif).
    taux: { XOF: 1, EUR: 655.957, USD: 606, dateUSD: '2026-12-05' },
    deblocages: {}, annulations: [],
    lots: [
      { id: 'LOT-001', date: '2026-09-01', reservePct: 20, pctAssocie: 40, accesAssocie: true },
      { id: 'LOT-002', date: '2026-11-20', reservePct: 20, pctAssocie: 0, accesAssocie: false }],
    articles: [
      { id: 'ART-001', lot: 'LOT-001', nom: 'Écouteurs', achat: 2500, prix: 5000, min: 4000, comType: 'fixe', com: 500 },
      { id: 'ART-002', lot: 'LOT-001', nom: 'Montre connectée', achat: 6000, prix: 12000, min: 10000, comType: 'pct', com: 10 },
      { id: 'ART-003', lot: 'LOT-002', nom: 'Lampe solaire', achat: 4000, prix: 7000, min: 6000, comType: 'fixe', com: 700 }],
    apports: [], depenses: [], stock: [], ventes: [], paiements: [], reversements: [], sorties: [],
    argentPerdu: [], remboursements: [], creancesPerdues: [], commissionsPayees: [], retours: [], comptages: [], acceptations: [], versionRegles: 1
  };
  const ap = (lot, p, montant) => S.apports.push(l({ lot, personne: p, detenteur: p, montant }));
  ap('LOT-001', 'D', 340000); ap('LOT-001', 'A', 60000); ap('LOT-002', 'D', 200000);
  const dep = (lot, poste, montant, par) => S.depenses.push(l({ lot, poste, montant, par }));
  dep('LOT-001', 'Achat', 220000, 'D'); dep('LOT-001', 'Transport en Chine', 30000, 'D'); dep('LOT-001', 'Fret', 80000, 'D');
  dep('LOT-001', 'Envoi et change', 8000, 'D'); dep('LOT-001', 'Douane', 40000, 'A'); dep('LOT-001', 'Livraison locale', 10000, 'A');
  dep('LOT-002', 'Achat', 150000, 'D'); dep('LOT-002', 'Envoi et change', 5000, 'D');
  const mv = (art, qte, de, vers) => S.stock.push(l({ art, qte, de, vers, date: '2026-09-15' }));
  mv('ART-001', 60, null, 'A'); mv('ART-002', 40, null, 'A');
  mv('ART-001', 30, 'A', 'V1'); mv('ART-001', 20, 'A', 'V2'); mv('ART-002', 20, 'A', 'V1'); mv('ART-002', 12, 'A', 'V2');
  S.sorties.push(l({ type: 'casse', art: 'ART-001', qte: 2, detenteur: 'A', date: '2026-09-15', photo: 'photo.jpg', retenue: 0 }));
  S.sorties.push(l({ type: 'echantillon', art: 'ART-002', qte: 1, detenteur: 'V1', date: '2026-09-18', retenue: 0 }));
  S.sorties.push(l({ type: 'manque', art: 'ART-002', qte: 1, detenteur: 'V2', date: '2026-11-30', retenue: 12000 }));
  const vte = (id, art, v, qte, pu, date, paye, client, datePromise) => {
    const a = S.articles.find((x) => x.id === art);
    S.ventes.push({ id, art, v, qte, pu, date, client: client || '', datePromise: datePromise || null, com: commissionVente(a, qte, pu) });
    if (paye) S.paiements.push(l({ vente: id, montant: paye, date, par: v }));
  };
  vte('VTE-001', 'ART-001', 'V1', 10, 5000, '2026-09-20T10:00', 50000);
  vte('VTE-002', 'ART-002', 'V1', 2, 11000, '2026-09-20T11:00', 10000, 'Client fictif A', '2026-09-25');
  vte('VTE-003', 'ART-002', 'V1', 6, 12000, '2026-10-02T09:00', 72000);
  vte('VTE-004', 'ART-001', 'V1', 6, 4500, '2026-12-04T17:00', 27000);
  vte('VTE-005', 'ART-001', 'V2', 8, 5000, '2026-11-28T10:00', 40000);
  vte('VTE-006', 'ART-002', 'V2', 3, 12000, '2026-11-29T15:00', 12000, 'Client fictif B', '2026-12-15');
  const rv = (de, vers, montant, date, confirme, ref) => S.reversements.push(l({ de, vers, montant, date, confirme, ref }));
  rv('V1', 'D', 100000, '2026-10-03T10:00', '2026-10-04', 'REF-FICTIVE-1');
  rv('V1', 'A', 32000, '2026-10-04T10:00', '2026-10-06', 'REF-FICTIVE-2');
  rv('V2', 'A', 20000, '2026-12-05T08:00', null, 'REF-FICTIVE-3');
  S.commissionsPayees.push(l({ v: 'V1', lot: 'LOT-001', montant: 12000, par: 'A' }));
  S.suivant = 100; S.vteSuivante = 7;
  return S;
}

const nouvelId = (S) => 'N' + (S.suivant++);
const actifs = (S, liste) => liste.filter((x) => !S.annulations.some((a) => a.ligne === x.id));
const article = (S, id) => S.articles.find((a) => a.id === id);
const nom = (S, id) => (S.personnes.find((p) => p.id === id) || { nom: '—' }).nom;
function commissionVente(a, qte, pu) { return a.comType === 'fixe' ? a.com * qte : Math.round(pu * qte * a.com / 100); }

const propre = (t) => String(t ?? '').replace(/'/g, '’').replace(/"/g, '”').replace(/</g, '‹').replace(/>/g, '›').replace(/&/g, 'et');

// Prix d'achat d'un article : facultatif (vide = inconnu)
function prixAchat(x) {
  if (x === undefined || x === null || x === '' || Number(x) === 0) return undefined;
  return entier(x, 'Prix d’achat');
}
// Coût de revient d'un article : prix d'achat, augmenté de sa part des frais du lot (transport, douane…)
function coutRevient(S, idArt) {
  const a = article(S, idArt);
  if (!a) return null;
  // Commande notée en une fois : tout ce qui a été dépensé, partagé entre les articles
  const duLot = actifs(S, S.articles).filter((y) => y.lot === a.lot);
  if (a.commandee && duLot.every((y) => y.commandee)) {
    const deps = actifs(S, S.depenses).filter((d) => d.lot === a.lot);
    const paye = (y) => somme(deps.filter((d) => d.pourArticle === y.id), (d) => d.montant);
    if (!paye(a)) return null;
    // Articles commandés, puis ceux arrivés en bon état dès que la réception est notée
    const recu = somme(actifs(S, S.stock).filter((m) => m.art === a.id && !m.de), (m) => m.qte);
    const casses = somme(actifs(S, S.sorties).filter((s) => s.art === a.id && s.reception), (s) => s.qte);
    return Math.round(somme(deps, (d) => d.montant) * paye(a) / somme(duLot, paye) / (recu - casses > 0 ? recu - casses : a.commandee));
  }
  if (!a.achat) return null;
  const arrives = actifs(S, S.stock).filter((m) => !m.de);
  let achats = 0;
  for (const x of actifs(S, S.articles).filter((y) => y.lot === a.lot)) {
    const qte = somme(arrives.filter((m) => m.art === x.id), (m) => m.qte);
    if (qte && !x.achat) return null;
    achats += qte * (x.achat || 0);
  }
  const frais = somme(actifs(S, S.depenses).filter((d) => d.lot === a.lot), (d) => d.montant);
  return Math.round(a.achat * (achats ? Math.max(1, frais / achats) : 1));
}
// Ce qu'une vente rapporte : montant, moins coût de revient, moins commission (null si le coût est inconnu)
function margeVente(S, v) {
  const cout = coutRevient(S, v.art), qte = qteNette(S, v);
  return cout === null ? null : qte * v.pu - qte * cout - Math.round(v.com * qte / v.qte);
}

// Ventes et crédits
// Un retour de client réduit la vente : quantité, montant dû, commission
const retoursDe = (S, idVente) => actifs(S, S.retours).filter((r) => r.vente === idVente);
const qteNette = (S, v) => v.qte - somme(retoursDe(S, v.id), (r) => r.qte);
const vendeursEtAssocie = (S) => S.personnes.filter((p) => p.role !== 'financeur');
function etatVente(S, v) {
  const qte = qteNette(S, v);
  const total = qte * v.pu;
  const paye = somme(actifs(S, S.paiements).filter((p) => p.vente === v.id), (p) => p.montant)
    - somme(retoursDe(S, v.id), (r) => r.rembourse);
  const perdu = Math.min(somme(actifs(S, S.creancesPerdues).filter((c) => c.vente === v.id), (c) => c.montant), total - paye);
  const reste = total - paye - perdu;
  const retard = reste > 0 && v.datePromise && jours(v.datePromise + 'T23:59') >= 0 ? jours(v.datePromise) : 0;
  return { qte, total, paye, perdu, reste, retard, aPasserEnPerte: reste > 0 && retard >= S.reglages.creditPerteJ,
    comAcquise: total ? Math.round(v.com * qte / v.qte * Math.min(paye, total) / total) : 0 };
}
const ventesActives = (S) => actifs(S, S.ventes);

// Stock
function stockDe(S, art, p) {
  return somme(actifs(S, S.stock).filter((m) => m.art === art), (m) => (m.vers === p ? m.qte : 0) - (m.de === p ? m.qte : 0))
    - somme(ventesActives(S).filter((v) => v.art === art && v.v === p), (v) => qteNette(S, v))
    - somme(actifs(S, S.sorties).filter((s) => s.art === art && s.detenteur === p), (s) => s.qte);
}

function bilanStock(S, art, p) {
  const mv = actifs(S, S.stock).filter((m) => m.art === art);
  return { recu: somme(mv.filter((m) => m.vers === p), (m) => m.qte),
    donne: somme(mv.filter((m) => m.de === p), (m) => m.qte),
    vendu: somme(ventesActives(S).filter((v) => v.art === art && v.v === p), (v) => qteNette(S, v)),
    sorti: somme(actifs(S, S.sorties).filter((s) => s.art === art && s.detenteur === p), (s) => s.qte),
    reste: stockDe(S, art, p) };
}

// Devises : les comptes sont tenus en FCFA ; une saisie en € ou $ est convertie au taux du jour, puis figée
function enFCFA(S, montant, devise) {
  const m = Number(montant), t = S.taux[devise];
  exiger(t > 0 && m > 0, 'Montant : nombre positif attendu.');
  return Math.round(m * t);
}

// ---------- Associé acheteur : il vend, et il achète lui-même chez un fournisseur ----------
const estAcheteur = (S, p) => !!(S.personnes.find((x) => x.id === p) || {}).acheteur;
const acheteurs = (S) => S.personnes.filter((p) => p.acheteur);
const reinvests = (S) => actifs(S, S.reinvestissements || []);
const reinvestsValides = (S) => reinvests(S).filter((x) => x.valide);
// Un acheteur ne touche pas de commission sur ses propres achats : il a une part du bénéfice
const commissionDe = (S, a, qte, pu, v) => ((S.lots.find((l) => l.id === a.lot) || {}).acheteur === v ? 0 : commissionVente(a, qte, pu));

// Argent détenu par un vendeur, du plus ancien encaissement au plus récent
function caisseVendeur(S, vid) {
  const lotDe = (idVente) => article(S, S.ventes.find((v) => v.id === idVente).art).lot;
  const lignes = actifs(S, S.paiements).filter((p) => p.par === vid)
    .map((p) => ({ lot: lotDe(p.vente), reste: p.montant, date: p.date }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const retirer = (liste, montant, lot) => {
    for (const x of liste) { if (lot && x.lot !== lot) continue; const pris = Math.min(x.reste, montant); x.reste -= pris; montant -= pris; }
    // Le lot visé ne suffit pas : le reste sort de l'argent des autres lots, il a bien quitté la caisse
    if (lot && montant > 0) retirer(liste, montant);
  };
  actifs(S, S.argentPerdu).filter((a) => a.personne === vid).forEach((a) => retirer(lignes, a.montant, a.lot));
  actifs(S, S.retours).filter((r) => r.par === vid).forEach((r) => retirer(lignes, r.rembourse, lotDe(r.vente)));
  // Gains réinvestis : cet argent devient de l'argent pour acheter, il n'est plus à remettre
  reinvestsValides(S).filter((x) => x.par === vid).forEach((x) => retirer(lignes, x.deCaisse));
  const rev = actifs(S, S.reversements).filter((r) => r.de === vid);
  const confirme = somme(rev.filter((r) => r.confirme), (r) => r.montant);
  const attente = somme(rev.filter((r) => !r.confirme), (r) => r.montant);
  const nonDeclare = lignes.map((x) => Object.assign({}, x));
  retirer(nonDeclare, confirme + attente);
  const ouvertes = nonDeclare.filter((x) => x.reste > 0);
  const detenu = somme(lignes, (x) => x.reste) - confirme;
  const aDeclarer = somme(ouvertes, (x) => x.reste);
  const retard = ouvertes.some((x) => heures(x.date) > S.reglages.delaiH);
  return { detenu, attente, aDeclarer, ouvertes, retard, plafond: aDeclarer >= S.reglages.plafond,
    bloque: retard && !S.deblocages[vid] };
}

// Soldes de Désiré et de l'associé
function solde(S, p) {
  return somme(actifs(S, S.apports).filter((a) => a.detenteur === p), (a) => a.montant)
    - somme(actifs(S, S.depenses).filter((d) => d.par === p), (d) => d.montant)
    + somme(actifs(S, S.paiements).filter((x) => x.par === p), (x) => x.montant)
    - somme(actifs(S, S.retours).filter((r) => r.par === p), (r) => r.rembourse)
    + somme(actifs(S, S.reversements).filter((r) => r.vers === p && r.confirme), (r) => r.montant)
    + somme(actifs(S, S.remboursements).filter((r) => r.vers === p), (r) => r.montant)
    - somme(actifs(S, S.reversements).filter((r) => r.de === p && r.confirme), (r) => r.montant)
    - somme(actifs(S, S.commissionsPayees).filter((c) => c.par === p), (c) => c.montant)
    - somme(actifs(S, S.argentPerdu).filter((a) => a.personne === p), (a) => a.montant);
}

// Commissions d'un vendeur, lot par lot (la retenue ne dépasse pas la commission du lot)
function commissions(S, vid, lot) {
  const lots = lot ? [lot] : S.lots.map((x) => x.id);
  const r = { acquise: 0, retenue: 0, resteARetenir: 0, payee: 0, due: 0 };
  for (const id of lots) {
    const acq = somme(ventesActives(S).filter((v) => v.v === vid && article(S, v.art).lot === id), (v) => etatVente(S, v).comAcquise);
    const demande = somme(actifs(S, S.sorties).filter((s) => s.detenteur === vid && article(S, s.art).lot === id), (s) => s.retenue || 0)
      + somme(actifs(S, S.argentPerdu).filter((a) => a.personne === vid && a.lot === id), (a) => a.retenue || 0);
    const ret = Math.min(demande, acq);
    r.acquise += acq; r.retenue += ret; r.resteARetenir += demande - ret;
    r.payee += somme(actifs(S, S.commissionsPayees).filter((c) => c.v === vid && c.lot === id), (c) => c.montant);
  }
  r.due = r.acquise - r.retenue - r.payee;
  return r;
}

// M = associé acheteur du lot, s'il y en a un
function partage(benefice, apportD, apportA, pctA, reservePct, apportM = 0, pctM = 0) {
  if (benefice <= 0) {
    return { deficit: -benefice, reserve: 0, partA: 0, partD: 0, partM: 0, reserveA: 0, recoitA: apportA, recoitM: apportM, recoitD: apportD + benefice };
  }
  const reserve = Math.round(benefice * reservePct / 100);
  const partA = Math.round((benefice - reserve) * pctA / 100);
  const partM = Math.round((benefice - reserve) * pctM / 100);
  const partD = benefice - reserve - partA - partM;
  return { deficit: 0, reserve, partA, partD, partM, reserveA: Math.round(reserve * pctA / 100), recoitA: apportA + partA, recoitM: apportM + partM, recoitD: apportD + partD };
}

function bilanLot(S, id) {
  const lot = S.lots.find((x) => x.id === id);
  const arts = S.articles.filter((a) => a.lot === id).map((a) => a.id);
  const ventes = ventesActives(S).filter((v) => arts.includes(v.art));
  const du = (l) => actifs(S, l).filter((x) => x.lot === id);
  const cout = somme(du(S.depenses), (d) => d.montant);
  const encaisse = somme(ventes, (v) => etatVente(S, v).paye);
  const restes = somme(ventes, (v) => etatVente(S, v).reste);
  const rembourse = somme(du(S.remboursements), (r) => r.montant);
  const vendeurs = vendeursEtAssocie(S).map((p) => commissions(S, p.id, id));
  const com = somme(vendeurs, (c) => c.acquise - c.retenue);
  const perdu = somme(du(S.argentPerdu), (a) => a.montant);
  const benefice = encaisse + rembourse - cout - com - perdu;
  const apD = somme(du(S.apports).filter((a) => a.personne === 'D'), (a) => a.montant);
  const apA = somme(du(S.apports).filter((a) => a.personne === 'A'), (a) => a.montant);
  const recu = somme(actifs(S, S.stock).filter((m) => arts.includes(m.art) && !m.de), (m) => m.qte);
  const vendu = somme(ventes, (v) => qteNette(S, v));
  const apM = lot.acheteur ? somme(du(S.apports).filter((a) => a.personne === lot.acheteur), (a) => a.montant) : 0;
  const pctM = lot.acheteur ? lot.pctAcheteur || 0 : 0;
  // Ce qui a été réinvesti dans un autre achat n'est plus à partager ici
  const reinvesti = somme(reinvestsValides(S).filter((x) => x.lot === id), (x) => x.montant);
  return { lot, cout, encaisse, restes, rembourse, com, perdu, benefice, apD, apA, apM, pctM, reinvesti, recu, vendu,
    ecoule: recu ? Math.round(100 * vendu / recu) : 0,
    miseRecuperee: cout ? Math.min(100, Math.round(100 * encaisse / cout)) : 0,
    partage: partage(benefice - reinvesti, apD, apA, lot.pctAssocie, lot.reservePct, apM, pctM) };
}

// Bénéfice d'un lot encore libre pour un nouveau réinvestissement (demandes en attente comptées)
const gainsLibres = (S, lot) => bilanLot(S, lot).benefice - somme(reinvests(S).filter((x) => x.lot === lot && !x.refuse), (x) => x.montant);
// Argent qu'un acheteur détient pour acheter : celui qu'on lui a confié, et les gains réinvestis
const fondsAchat = (S, p) => solde(S, p) - caisseVendeur(S, p).detenu;
function confieRestant(S, p) {
  return somme(actifs(S, S.reversements).filter((x) => x.vers === p && x.confirme), (x) => x.montant)
    - somme(actifs(S, S.apports).filter((a) => a.origine === 'confie' && a.par === p), (a) => a.montant)
    - somme(reinvestsValides(S).filter((x) => x.par === p), (x) => x.deConfie);
}
const resteReinvest = (S, x) => x.montant - somme(actifs(S, S.apports).filter((a) => a.origine === x.id), (a) => a.montant);
// Ce qu'un acheteur voit de ses propres achats : coût, ventes, bénéfice, sa part, qui détient quoi
function suiviAchats(S, p) {
  return actifs(S, S.lots).filter((l) => l.acheteur === p).map((l) => {
    const b = bilanLot(S, l.id);
    const stock = [];
    actifs(S, S.articles).filter((a) => a.lot === l.id).forEach((a) => S.personnes.forEach((x) => {
      const qte = stockDe(S, a.id, x.id);
      if (qte > 0) stock.push({ art: a.id, personne: x.id, qte });
    }));
    return { lot: l.id, date: l.date, fournisseur: l.fournisseur, cout: b.cout, encaisse: b.encaisse, com: b.com, benefice: b.benefice,
      reinvesti: b.reinvesti, libre: Math.max(0, gainsLibres(S, l.id)), pct: b.pctM, mise: b.apM, part: b.partage.partM, stock };
  });
}

function controles(S) {
  const vendeurs = S.personnes.filter((p) => p.role === 'vendeur');
  const ventes = ventesActives(S);
  const t = (l) => somme(actifs(S, l), (x) => x.montant);
  // Une mise sans détenteur dit seulement à qui revient l'argent : il est déjà compté ailleurs
  const entre = t(S.apports.filter((a) => a.detenteur)) + t(S.paiements) + t(S.remboursements);
  const sorti = t(S.depenses) + t(S.commissionsPayees) + t(S.argentPerdu) + somme(actifs(S, S.retours), (r) => r.rembourse)
    + solde(S, 'D') + solde(S, 'A') + somme(vendeurs, (p) => solde(S, p.id));
  const recu = somme(actifs(S, S.stock).filter((m) => !m.de), (m) => m.qte);
  const marchandise = somme(ventes, (v) => qteNette(S, v)) + somme(actifs(S, S.sorties), (s) => s.qte)
    + somme(S.articles, (a) => somme(S.personnes, (p) => stockDe(S, a.id, p.id)));
  const vendu = somme(ventes, (v) => etatVente(S, v).total);
  const detail = somme(actifs(S, S.reversements).filter((r) => r.confirme && vendeurs.some((p) => p.id === r.de)), (r) => r.montant)
    + somme(vendeurs, (p) => caisseVendeur(S, p.id).detenu)
    + somme(ventes, (v) => etatVente(S, v).reste + etatVente(S, v).perdu)
    + somme(actifs(S, S.argentPerdu).filter((a) => vendeurs.some((p) => p.id === a.personne)), (a) => a.montant)
    + somme(actifs(S, S.paiements).filter((x) => !vendeurs.some((p) => p.id === x.par)), (x) => x.montant)
    - somme(actifs(S, S.retours).filter((r) => !vendeurs.some((p) => p.id === r.par)), (r) => r.rembourse)
    + somme(reinvestsValides(S), (x) => x.deCaisse);
  return [
    { nom: 'Argent', a: entre, b: sorti },
    { nom: 'Marchandise', a: recu, b: marchandise },
    { nom: 'Ventes', a: vendu, b: detail }];
}

// ---------- Saisies : chaque action vérifie la règle puis AJOUTE une ligne ----------
function exiger(cond, message) { if (!cond) throw new Error(message); }
const entier = (x, quoi) => { const n = Number(x); exiger(Number.isInteger(n) && n > 0, quoi + ' : nombre entier positif attendu.'); return n; };

function vendre(S, o) {
  const a = article(S, o.art); const qte = entier(o.qte, 'Quantité'); const pu = entier(o.pu, 'Prix');
  const paye = Number(o.paye || 0); const total = qte * pu;
  exiger(a && qte <= stockDe(S, a.id, o.v), 'Pas assez de stock.');
  exiger(pu >= a.min, 'Prix sous le minimum autorisé (' + a.min + ' FCFA).');
  exiger(Number.isInteger(paye) && paye >= 0 && paye <= total, 'Montant payé entre 0 et ' + total + '.');
  if (paye < total) exiger(o.client && o.datePromise, 'Crédit : le nom du client et la date promise sont obligatoires.');
  const id = 'VTE-' + String(S.vteSuivante++).padStart(3, '0');
  S.ventes.push({ id, art: a.id, v: o.v, qte, pu, date: MAINTENANT, client: o.client || '', datePromise: paye < total ? o.datePromise : null, com: commissionDe(S, a, qte, pu, o.v) });
  if (paye) S.paiements.push({ id: nouvelId(S), vente: id, montant: paye, date: MAINTENANT, par: o.v });
  return id;
}
function encaisser(S, o) {
  const v = S.ventes.find((x) => x.id === o.vente); const m = entier(o.montant, 'Montant'); const e = etatVente(S, v);
  exiger(m <= e.reste + e.perdu, 'Le client ne doit que ' + (e.reste + e.perdu) + ' FCFA.');
  S.paiements.push({ id: nouvelId(S), vente: v.id, montant: m, date: MAINTENANT, par: v.v });
}
function preuveRemise(o) {
  if (o.mode === 'especes') return { mode: 'especes', ref: '' };
  exiger(o.ref, 'Mobile money : le numéro de la transaction est obligatoire.');
  return { mode: 'mobile', ref: o.ref };
}
function reverser(S, o) {
  const m = entier(o.montant, 'Montant'); const c = caisseVendeur(S, o.de);
  exiger(m <= c.aDeclarer, 'Vous ne pouvez déclarer que ' + c.aDeclarer + ' FCFA.');
  const preuve = preuveRemise(o);
  S.reversements.push({ id: nouvelId(S), de: o.de, vers: o.vers, montant: m, date: MAINTENANT, confirme: null, ...preuve });
  delete S.deblocages[o.de];
}
function sortir(S, o) {
  const a = article(S, o.art); const qte = entier(o.qte, 'Quantité');
  exiger(a && qte <= stockDe(S, a.id, o.detenteur), 'Pas assez de stock.');
  if (o.type === 'casse') exiger(o.photo, 'Casse : la photo est obligatoire.');
  S.sorties.push({ id: nouvelId(S), type: o.type, art: a.id, qte, detenteur: o.detenteur, date: MAINTENANT, photo: o.photo || '',
    retenue: o.type === 'manque' ? qte * a.prix : 0 });
}
function perdreArgent(S, o) {
  let m = entier(o.montant, 'Montant'); const c = caisseVendeur(S, o.personne);
  exiger(m <= c.aDeclarer, 'Vous ne détenez que ' + c.aDeclarer + ' FCFA non remis.');
  for (const x of c.ouvertes) {
    const part = Math.min(m, x.reste); if (!part) continue; m -= part;
    S.argentPerdu.push({ id: nouvelId(S), lot: x.lot, personne: o.personne, motif: o.motif, montant: part, retenue: o.motif === 'manque' ? part : 0, date: MAINTENANT });
  }
}
// Retour d'un client : l'article revient en stock ; on ne rembourse que ce qui dépasse le nouveau montant dû
function retourClient(S, o) {
  const v = S.ventes.find((x) => x.id === o.vente); exiger(v, 'Choisissez une vente.');
  const e = etatVente(S, v); const qte = entier(o.qte, 'Quantité');
  exiger(qte <= e.qte, 'Cette vente ne compte que ' + e.qte + ' article(s).');
  const rembourse = Math.max(0, e.paye - (e.qte - qte) * v.pu);
  const vendeur = S.personnes.find((p) => p.id === o.par).role === 'vendeur';
  if (vendeur) exiger(rembourse <= caisseVendeur(S, o.par).aDeclarer, 'Pas assez d’argent en main : choisissez « Désiré rembourse ».');
  S.retours.push({ id: nouvelId(S), vente: v.id, qte, rembourse, par: o.par, date: MAINTENANT });
  return rembourse;
}
// Invendus rendus : saisi par celui qui les reçoit (l'associé), pour qu'un vendeur ne puisse pas masquer un manque
function rendreStock(S, o) {
  const qte = entier(o.qte, 'Quantité');
  exiger(qte <= stockDe(S, o.art, o.de), 'Ce vendeur n’en a pas autant.');
  S.stock.push({ id: nouvelId(S), art: o.art, qte, de: o.de, vers: o.vers || 'A', date: MAINTENANT });
}
const peutValider = (qui, concerne) => qui === 'D' || (qui === 'A' && concerne !== 'A');

// Argent qu'une personne doit avoir en main aujourd'hui (remises déjà déclarées retirées)
function enMain(S, p) {
  if (S.personnes.find((x) => x.id === p).role === 'vendeur') return caisseVendeur(S, p).aDeclarer + fondsAchat(S, p);
  return solde(S, p) - somme(actifs(S, S.reversements).filter((r) => r.de === p && !r.confirme), (r) => r.montant);
}
function remettreADesire(S, o) {
  const m = entier(o.montant, 'Montant'); const dispo = enMain(S, 'A');
  exiger(m <= dispo, 'Vous ne pouvez déclarer que ' + dispo + ' FCFA.');
  const preuve = preuveRemise(o);
  S.reversements.push({ id: nouvelId(S), de: 'A', vers: 'D', montant: m, date: MAINTENANT, confirme: null, ...preuve });
}

function remettreAAssocie(S, o) {
  const m = entier(o.montant, 'Montant'); const dispo = Math.max(0, enMain(S, 'D'));
  exiger(m <= dispo, 'Seulement ' + dispo + ' FCFA notés chez Désiré : ajoutez d’abord cet argent à un lot.');
  const preuve = preuveRemise(o);
  S.reversements.push({ id: nouvelId(S), de: 'D', vers: 'A', montant: m, date: MAINTENANT, confirme: null, ...preuve });
}
function ajouterApport(S, o) {
  S.apports.push({ id: nouvelId(S), lot: o.lot, personne: o.personne, detenteur: o.personne, montant: entier(o.montant, 'Montant'), date: MAINTENANT });
}
function modifierArticle(S, o) {
  const a = article(S, o.id); exiger(a, 'Article introuvable.');
  const prix = entier(o.prix, 'Prix de vente'), min = entier(o.min, 'Prix minimum'), com = entier(o.com, 'Commission');
  exiger(min <= prix, 'Le minimum dépasse le prix de vente.');
  exiger(o.article, 'Nom de l’article obligatoire.');
  Object.assign(a, { nom: o.article, achat: prixAchat(o.achat), prix, min, com, comType: o.comType });
}
// Une commande saisie par erreur : rien reçu, rien vendu. Ses dépenses partent avec elle
function lotVide(S, id) {
  const arts = S.articles.filter((a) => a.lot === id).map((a) => a.id);
  return !actifs(S, S.stock).some((m) => arts.includes(m.art)) && !actifs(S, S.ventes).some((v) => arts.includes(v.art));
}

// Comptage : chacun déclare ce qu'il a vraiment ; l'écart est noté, jamais corrigé tout seul
function compter(S, o) {
  const n = Number(o.montant);
  exiger(o.montant !== '' && Number.isInteger(n) && n >= 0, 'Montant compté : nombre entier attendu.');
  const attendu = enMain(S, o.personne);
  const c = { id: nouvelId(S), personne: o.personne, compte: n, attendu, ecart: n - attendu, date: MAINTENANT, traite: false };
  S.comptages.push(c);
  return c;
}
function retenirEcart(S, id) {
  const c = S.comptages.find((x) => x.id === id);
  exiger(c && !c.traite && c.ecart < 0, 'Aucun manque à retenir.');
  const montant = Math.min(-c.ecart, caisseVendeur(S, c.personne).aDeclarer);
  perdreArgent(S, { personne: c.personne, motif: 'manque', montant });
  c.traite = true;
}

// Qui a saisi quoi, et quand : chaque ligne nouvelle le garde
const identifiants = (S) => new Set(Object.values(S).filter(Array.isArray).flat().map((x) => x && x.id));
function marquer(S, anciens, par) {
  for (const liste of Object.values(S)) {
    if (!Array.isArray(liste)) continue;
    for (const x of liste) if (x && x.id && !anciens.has(x.id) && !x.saisiLe) Object.assign(x, { saisiPar: par, saisiLe: MAINTENANT });
  }
}
// Augustin et les vendeurs corrigent ce qu'ils ont saisi pendant 24 h, ensuite c'est figé ; Désiré corrige toujours.
// Un vendeur ne peut qu'annuler, et seulement ses propres saisies.
const DELAI_CORRECTION_H = 24;
const recente = (x, qui) => x.saisiPar === qui && !!x.saisiLe && heures(x.saisiLe) < DELAI_CORRECTION_H;
function refusCorrection(qui, x) {
  if (qui === 'D') return '';
  if (qui !== 'A') {
    if (x.saisiPar !== qui) return 'Vous ne pouvez annuler que vos propres saisies.';
    if (x.confirmee) return 'Déjà confirmée par celui qui a reçu : seul Désiré peut la corriger.';
    if (x.suite) return 'Cette saisie a déjà eu une suite (décision, paiement de commission…) : prévenez Désiré.';
    return recente(x, qui) ? '' : 'Plus de 24 h : prévenez Désiré.';
  }
  if (x.confirmee) return 'Déjà confirmée par celui qui a reçu : seul Désiré peut la corriger.';
  if (x.saisiPar === 'A' && x.autres) return 'Désiré a ajouté des saisies à cette commande : lui seul peut l’annuler en entier.';
  if (x.saisiPar === 'A') return recente(x, 'A') ? '' : 'Plus de 24 h : seul Désiré peut corriger cette saisie.';
  return x.concerne === 'A' ? 'Cela vous concerne : seul Désiré peut annuler.' : '';
}
const peutCorriger = (qui, x) => !refusCorrection(qui, x);

// Correction : on n'efface rien, on ajoute une ligne qui annule
function saisies(S) {
  const f = (n) => n.toLocaleString('fr-FR') + ' F';
  const art = (id) => article(S, id).nom;
  const aug = (a, b) => (a === 'A' || b === 'A' ? 'A' : null);
  const l = [];
  const ajoute = (liste, type, concerne, texte) => actifs(S, liste).filter((x) => !x.achatDe && !x.lie).forEach((x) => l.push({ id: x.id, type, concerne: concerne(x), texte: texte(x), date: x.saisiLe || x.date || '',
    saisiPar: x.saisiPar, saisiLe: x.saisiLe, montant: x.montant,
    confirmee: type === 'remise' && !!x.confirme,
    montantCorrigeable: type === 'apport' || type === 'depense' || (type === 'remise' && !x.confirme && !x.pourAchat) }));
  ajoute(S.ventes, 'vente', (v) => v.v, (v) => 'Vente ' + v.id + ' · ' + v.qte + ' × ' + art(v.art) + ' à ' + f(v.pu) + ' · ' + nom(S, v.v));
  ajoute(S.paiements.filter((p) => (S.ventes.find((v) => v.id === p.vente) || {}).datePromise), 'paiement', (p) => p.par, (p) => 'Encaissement ' + f(p.montant) + ' · ' + p.vente);
  ajoute(S.reversements, 'remise', (r) => aug(r.de, r.vers) || r.de, (r) => 'Remise ' + f(r.montant) + ' · ' + nom(S, r.de) + ' → ' + nom(S, r.vers));
  ajoute(S.depenses, 'depense', (d) => d.par, (d) => 'Dépense ' + f(d.montant) + ' · ' + d.poste + ' · ' + d.lot);
  ajoute(S.sorties, 'sortie', (s) => s.detenteur, (s) => 'Sortie (' + s.type + ') ' + s.qte + ' × ' + art(s.art) + ' · ' + nom(S, s.detenteur));
  ajoute(S.argentPerdu, 'argent', (a) => a.personne, (a) => 'Argent perdu ' + f(a.montant) + ' · ' + nom(S, a.personne));
  ajoute(S.retours, 'retour', (r) => S.ventes.find((v) => v.id === r.vente).v, (r) => 'Retour client ' + r.qte + ' article(s) · ' + r.vente);
  ajoute(S.stock, 'stock', (m) => aug(m.de, m.vers) || m.vers, (m) => (m.de ? 'Stock ' + nom(S, m.de) + ' → ' + nom(S, m.vers) : 'Réception') + ' · ' + m.qte + ' × ' + art(m.art));
  ajoute(S.commissionsPayees, 'commission', (c) => c.v, (c) => 'Commission payée ' + f(c.montant) + ' · ' + nom(S, c.v));
  // Argent mis et lots : seul Désiré les annule
  ajoute(S.apports, 'apport', () => 'A', (a) => 'Apport ' + f(a.montant) + ' · ' + nom(S, a.personne) + ' · ' + (a.lot || 'argent à placer'));
  ajoute(S.lots.filter((x) => !x.acheteur && lotVide(S, x.id)), 'lot', () => 'A', (x) => 'Commande ' + x.id + ' en entier (rien reçu ni vendu)');
  l.filter((s) => s.type === 'lot').forEach((s) => { s.autres = actifs(S, S.depenses.concat(S.apports)).some((y) => y.lot === s.id && y.saisiPar !== s.saisiPar); });
  ajoute(S.lots.filter((x) => x.acheteur), 'achat', () => 'A', (x) => 'Achat ' + x.id + ' en entier · ' + nom(S, x.acheteur));
  ajoute(reinvests(S).filter((x) => x.valide), 'reinvest', () => 'A', (x) => 'Réinvestissement ' + f(x.montant) + ' · ' + x.lot);
  // Ce que quelqu'un d'autre a fait après coup sur une saisie : un vendeur ne peut plus l'annuler seul
  l.forEach((s) => { s.suite = suiteParUnAutre(S, s); });
  return l.sort((a, b) => b.date.localeCompare(a.date));
}
function suiteParUnAutre(S, s) {
  const autre = (y) => y.saisiPar !== s.saisiPar;
  if (s.type === 'vente') {
    const v = S.ventes.find((x) => x.id === s.id);
    return [S.paiements, S.retours, S.creancesPerdues].some((l) => actifs(S, l).some((y) => y.vente === s.id && autre(y)))
      || actifs(S, S.commissionsPayees).some((c) => c.v === v.v && (c.saisiLe || c.date || '') > (s.saisiLe || ''));
  }
  if (s.type === 'sortie') {
    const x = S.sorties.find((y) => y.id === s.id);
    return !!x.decidee || (x.aRembourser !== undefined && x.aRembourser !== null) || actifs(S, S.remboursements).some((r) => r.sortie === s.id);
  }
  if (s.type === 'achat') return actifs(S, S.stock.concat(S.depenses, S.apports)).some((y) => y.achatDe === s.id && autre(y));
  return false;
}
function coherent(S) {
  return S.articles.every((a) => S.personnes.every((p) => stockDe(S, a.id, p.id) >= 0))
    && S.personnes.filter((p) => p.role === 'vendeur').every((p) => { const c = caisseVendeur(S, p.id); return c.detenu >= 0 && c.detenu >= c.attente && fondsAchat(S, p.id) >= 0 && confieRestant(S, p.id) >= 0; })
    && actifs(S, S.apports).every((a) => !a.origine || a.origine === 'confie' || a.origine === 'poche' || reinvestsValides(S).some((x) => x.id === a.origine))
    && ventesActives(S).every((v) => qteNette(S, v) >= 0 && etatVente(S, v).paye >= 0 && etatVente(S, v).reste >= 0)
    && controles(S).every((c) => c.a === c.b);
}
function annuler(S, o) {
  const x = saisies(S).find((s) => s.id === o.id);
  exiger(x, 'Choisissez la saisie à annuler.');
  exiger(peutCorriger(o.par, x), refusCorrection(o.par, x));
  exiger(o.motif, 'Le motif est obligatoire.');
  exiger(!actifs(S, S.remboursements).some((r) => r.sortie === x.id), 'Un remboursement est lié à cette saisie : annulation impossible.');
  const lignes = [x.id];
  // Une dépense payée de sa poche : l'argent mis noté avec elle part aussi
  actifs(S, S.apports).filter((a) => a.lie === x.id).forEach((a) => lignes.push(a.id));
  if (x.type === 'vente') [S.paiements, S.retours, S.creancesPerdues].forEach((l) => actifs(S, l).filter((y) => y.vente === x.id).forEach((y) => lignes.push(y.id)));
  if (x.type === 'achat') actifs(S, S.stock.concat(S.depenses, S.apports)).filter((y) => y.achatDe === x.id).concat(S.articles.filter((a) => a.lot === x.id)).forEach((y) => lignes.push(y.id));
  if (x.type === 'achat') exiger(!ventesActives(S).some((v) => article(S, v.art).lot === x.id), 'Des articles de cet achat sont déjà vendus : annulez d’abord ces ventes.');
  if (x.type === 'lot') actifs(S, S.apports.concat(S.depenses)).filter((a) => a.lot === x.id).concat(S.articles.filter((a) => a.lot === x.id)).forEach((y) => lignes.push(y.id));
  const avant = S.annulations.length;
  lignes.forEach((ligne) => S.annulations.push({ id: nouvelId(S), ligne, motif: o.motif, par: o.par, date: MAINTENANT, texte: ligne === x.id ? x.texte : '' }));
  if (!coherent(S)) {
    S.annulations.length = avant;
    throw new Error('Annulation impossible : d’autres saisies en dépendent (stock donné, argent déjà remis). Annulez-les d’abord.');
  }
}

// Se tromper de montant : l'ancienne ligne reste, barrée, et une ligne corrigée la remplace
function corriger(S, o) {
  const x = saisies(S).find((s) => s.id === o.id);
  exiger(x, 'Choisissez la saisie à corriger.');
  exiger(peutCorriger(o.par, x), refusCorrection(o.par, x));
  exiger(x.montantCorrigeable, 'Le montant de cette saisie ne se change pas : annulez-la puis notez-la à nouveau.');
  exiger(o.motif, 'Le motif est obligatoire.');
  const m = entier(o.montant, 'Montant');
  exiger(m !== x.montant, 'C’est déjà ce montant.');
  const liste = { apport: S.apports, depense: S.depenses, remise: S.reversements }[x.type];
  const ancienne = liste.find((y) => y.id === x.id);
  const liees = actifs(S, S.apports).filter((a) => a.lie === x.id);
  const avant = { annulations: S.annulations.length, apports: S.apports.length, depenses: S.depenses.length, reversements: S.reversements.length };
  const defaire = (message) => { Object.entries(avant).forEach(([k, n]) => { S[k].length = n; }); throw new Error(message); };
  [ancienne, ...liees].forEach((y) => S.annulations.push({ id: nouvelId(S), ligne: y.id, motif: o.motif, par: o.par, date: MAINTENANT, texte: y === ancienne ? x.texte + ' (corrigé : ' + m.toLocaleString('fr-FR') + ' F)' : '' }));
  if (x.type === 'remise') {
    const vendeur = S.personnes.find((p) => p.id === ancienne.de).role === 'vendeur';
    const dispo = Math.max(0, vendeur ? caisseVendeur(S, ancienne.de).aDeclarer : enMain(S, ancienne.de));
    if (m > dispo) defaire('Vous ne pouvez déclarer que ' + dispo + ' FCFA.');
  }
  const nouvelle = Object.assign({}, ancienne, { id: nouvelId(S), montant: m, remplace: ancienne.id }, x.type === 'depense' && ancienne.devise ? { devise: 'XOF', montantOrigine: m, taux: 1 } : {});
  liste.push(nouvelle);
  liees.forEach((a) => S.apports.push(Object.assign({}, a, { id: nouvelId(S), montant: m, lie: nouvelle.id, remplace: a.id })));
  if (!coherent(S)) defaire('Correction impossible : d’autres saisies en dépendent.');
}

// ---------- La commande en une fois ----------
const TYPES_FRAIS = ['Transport en Chine', 'Avion', 'Bateau', 'Douane', 'Envoi et change', 'Livraison', 'Réception du colis', 'Autre'];
const PAYE_AVEC = ['affaire', 'compte', 'poche'];
// Un paiement sur une commande : « compte » = l'argent noté chez Désiré ; « poche » = aussi noté comme argent mis
function payer(S, o) {
  const id = nouvelId(S), devise = o.devise || 'XOF';
  S.depenses.push({ id, date: MAINTENANT, lot: o.lot, poste: o.poste, montant: o.montant, par: o.argent === 'compte' ? 'D' : o.par, argent: o.argent,
    ref: propre(o.ref), devise, montantOrigine: o.brut, taux: S.taux[devise], ...(o.precision ? { precision: o.precision } : {}), ...(o.pourArticle ? { pourArticle: o.pourArticle } : {}) });
  if (o.argent === 'poche') S.apports.push({ id: nouvelId(S), date: MAINTENANT, lot: o.lot, personne: o.par, detenteur: o.par, montant: o.montant, lie: id });
}
// Vérifie toutes les lignes avant d'en écrire une seule
function lireLignesFrais(S, o) {
  return (o.frais || []).map((x, i) => {
    const n = 'Frais ' + (i + 1) + ' : ';
    exiger(TYPES_FRAIS.includes(x.type), n + 'choisissez le type.');
    exiger(x.type !== 'Autre' || x.precision, n + 'précisez de quel frais il s’agit.');
    exiger(String(x.ref || '').trim(), n + 'le reçu est obligatoire (numéro ou petite note).');
    const argent = x.argent || o.argent;
    exiger(PAYE_AVEC.includes(argent), n + 'dites avec quel argent il a été payé.');
    return { poste: x.type, precision: propre(String(x.precision || '').trim().slice(0, 60)), ref: String(x.ref).trim().slice(0, 120), argent, devise: o.devise || 'XOF', brut: Number(x.montant), montant: enFCFA(S, x.montant, o.devise || 'XOF') };
  });
}
function ajouterFrais(S, o) {
  exiger(S.lots.some((l) => l.id === o.lot), 'Commande introuvable.');
  const lignes = lireLignesFrais(S, o);
  exiger(lignes.length, 'Ajoutez au moins un frais.');
  lignes.forEach((x) => payer(S, { ...x, lot: o.lot, par: o.par }));
  return somme(lignes, (x) => x.montant);
}
// Nouvelle commande, ou un article de plus sur une commande (o.lot)
function passerCommande(S, o) {
  exiger(PAYE_AVEC.includes(o.argent), 'Dites avec quel argent l’achat a été payé.');
  exiger(String(o.ref || '').trim(), 'Le reçu de l’achat est obligatoire (numéro ou petite note).');
  const devise = o.devise || 'XOF', montant = enFCFA(S, o.montant, devise), qte = entier(o.qte, 'Nombre d’articles');
  const lignes = lireLignesFrais(S, o);
  const lot = o.lot || 'LOT-' + String(S.lots.length + 1).padStart(3, '0');
  if (o.lot) exiger(S.lots.some((l) => l.id === lot), 'Commande introuvable.');
  const art = ajouterArticle(S, { lot, article: propre(o.article), achat: Math.max(1, Math.round(montant / qte)), prix: o.prix, min: o.min, com: o.com, comType: o.comType, qte: 0, fiche: { commandee: qte } });
  if (!o.lot) S.lots.push({ id: lot, date: MAINTENANT.slice(0, 10), reservePct: o.res, pctAssocie: o.pct, accesAssocie: true });
  payer(S, { lot, par: o.par, argent: o.argent, poste: 'Achat', montant, devise, brut: Number(o.montant), ref: String(o.ref).trim().slice(0, 120), pourArticle: art });
  lignes.forEach((x) => payer(S, { ...x, lot, par: o.par }));
  return lot;
}

// Reprise des commandes lancées avant l'application
function ajouterArticle(S, o) {
  const prix = entier(o.prix, 'Prix de vente'), min = entier(o.min, 'Prix minimum'), com = entier(o.com, 'Commission');
  exiger(min <= prix, 'Le minimum dépasse le prix de vente.');
  exiger(o.article, 'Nom de l’article obligatoire.');
  exiger(/\p{L}/u.test(o.article), 'Nom de l’article : écrivez un nom (ex. Écouteurs), pas seulement un chiffre.');
  const qte = Number(o.qte || 0);
  exiger(Number.isInteger(qte) && qte >= 0, 'Quantité reçue incorrecte.');
  const id = 'ART-' + String(S.articles.length + 1).padStart(3, '0');
  S.articles.push({ id, lot: o.lot, nom: o.article, achat: prixAchat(o.achat), prix, min, comType: o.comType, com, ...o.fiche });
  if (qte) S.stock.push({ id: nouvelId(S), art: id, qte, de: null, vers: o.vers || 'A', date: MAINTENANT, ...(o.achatDe ? { achatDe: o.achatDe } : {}) });
  return id;
}

const GAMMES = ['Eau de parfum', 'Eau de toilette', 'Eau de Cologne', 'Extrait de parfum', 'Brume', 'Huile parfumée', 'Déodorant', 'Coffret', 'Autre'];

const nomParfum = (x) => [x.gamme, x.marque, x.modele, x.ml ? x.ml + ' ml' : ''].filter(Boolean).join(' ');

// Argent confié pour acheter. Désiré peut envoyer de l'argent neuf : il est alors noté comme entrant
function confier(S, o) {
  const m = entier(o.montant, 'Montant');
  const preuve = preuveRemise(o);
  const dispo = Math.max(0, enMain(S, o.de));
  if (o.de === 'D' && m > dispo) S.apports.push({ id: nouvelId(S), lot: null, personne: 'D', detenteur: 'D', montant: m - dispo, date: MAINTENANT });
  else exiger(m <= dispo, 'Seulement ' + dispo + ' FCFA de l’affaire notés chez vous.');
  S.reversements.push({ id: nouvelId(S), de: o.de, vers: o.vers, montant: m, date: MAINTENANT, confirme: null, pourAchat: true, ...preuve });
}

// Un achat chez un fournisseur : un nouveau lot, ses articles reçus chez l'acheteur, sa dépense et sa mise
function acheter(S, o) {
  exiger(o.ref, 'Le reçu est obligatoire (numéro ou petite note).');
  exiger(o.lignes && o.lignes.length, 'Ajoutez au moins un article.');
  const frais = Number(o.frais || 0);
  exiger(Number.isInteger(frais) && frais >= 0, 'Frais : nombre entier attendu.');
  const total = somme(o.lignes, (x) => entier(x.qte, 'Quantité') * entier(x.achat, 'Prix d’achat')) + frais;
  const reinvest = reinvestsValides(S).find((x) => x.id === o.source && x.par === o.par);
  if (reinvest) exiger(total <= resteReinvest(S, reinvest), 'Il ne reste que ' + resteReinvest(S, reinvest) + ' FCFA de gains validés.');
  else if (o.source !== 'poche') {
    exiger(o.source === 'D' || o.source === 'A', 'Dites d’où vient l’argent.');
    exiger(total <= confieRestant(S, o.par), 'Argent confié disponible : ' + confieRestant(S, o.par) + ' FCFA. Confirmez d’abord ce que vous avez reçu.');
  }
  const id = 'LOT-' + String(S.lots.length + 1).padStart(3, '0');
  const personne = S.personnes.find((p) => p.id === o.par);
  S.lots.push({ id, date: MAINTENANT.slice(0, 10), reservePct: S.reglages.reservePct, pctAssocie: 0, accesAssocie: true,
    acheteur: o.par, pctAcheteur: personne.pct || 0, fournisseur: o.fournisseur || '' });
  for (const x of o.lignes) {
    ajouterArticle(S, { lot: id, article: x.article, achat: x.achat, prix: x.prix, min: x.min, com: x.com, comType: 'fixe', qte: x.qte,
      vers: o.par, achatDe: id, fiche: { gamme: x.gamme, marque: x.marque, ml: x.ml } });
  }
  S.depenses.push({ id: nouvelId(S), date: MAINTENANT, lot: id, poste: 'Achat', montant: total, par: o.par, ref: o.ref, photo: o.photo || '', achatDe: id });
  const mise = (p, montant, extra) => montant > 0 && S.apports.push({ id: nouvelId(S), date: MAINTENANT, lot: id, personne: p, detenteur: null, montant, par: o.par, achatDe: id, ...extra });
  if (reinvest) {
    // Les gains appartiennent à chacun selon ses parts dans le lot d'origine
    const source = S.lots.find((l) => l.id === reinvest.lot);
    const a = Math.round(total * source.pctAssocie / 100), m = Math.round(total * (source.pctAcheteur || 0) / 100);
    mise('A', a, { origine: reinvest.id }); mise(o.par, m, { origine: reinvest.id }); mise('D', total - a - m, { origine: reinvest.id });
  } else if (o.source === 'poche') {
    mise(o.par, total, { detenteur: o.par, origine: 'poche' });
  } else {
    mise(o.source, total, { origine: 'confie' });
  }
  return { id, total };
}

// Réinvestir des gains : l'acheteur demande, Désiré seul valide
function demanderReinvest(S, o) {
  const m = entier(o.montant, 'Montant');
  const lot = S.lots.find((l) => l.id === o.lot);
  exiger(lot && lot.acheteur === o.par, 'Choisissez un de vos lots.');
  const libre = Math.max(0, gainsLibres(S, o.lot));
  exiger(m <= libre, 'Gains déjà encaissés et libres sur ce lot : ' + libre + ' FCFA.');
  S.reinvestissements = S.reinvestissements || [];
  S.reinvestissements.push({ id: nouvelId(S), date: MAINTENANT, par: o.par, lot: o.lot, montant: m, valide: null, refuse: null });
}
function deciderReinvest(S, o) {
  const x = reinvests(S).find((y) => y.id === o.id);
  exiger(x && !x.valide && !x.refuse, 'Demande introuvable ou déjà décidée.');
  if (!o.accord) { x.refuse = MAINTENANT; return; }
  exiger(x.montant <= bilanLot(S, x.lot).benefice - bilanLot(S, x.lot).reinvesti, 'Les gains de ce lot ne suffisent plus.');
  const caisse = Math.max(0, caisseVendeur(S, x.par).aDeclarer), confie = Math.max(0, confieRestant(S, x.par));
  exiger(x.montant <= caisse + confie, 'Il n’a que ' + (caisse + confie) + ' FCFA en main : faites-lui d’abord remettre cet argent.');
  x.deCaisse = Math.min(x.montant, caisse); x.deConfie = x.montant - x.deCaisse; x.valide = MAINTENANT;
}
function reprendreLot(S, o) {
  const d = Number(o.depD || 0), a = Number(o.depA || 0);
  exiger(Number.isInteger(d) && Number.isInteger(a) && d >= 0 && a >= 0 && d + a > 0, 'Indiquez ce qui a déjà été dépensé.');
  exiger(o.date, 'Date de la commande obligatoire.');
  const id = 'LOT-' + String(S.lots.length + 1).padStart(3, '0');
  ajouterArticle(S, Object.assign({}, o, { lot: id }));
  S.lots.push({ id, date: o.date, reservePct: S.reglages.reservePct, pctAssocie: 0, accesAssocie: true, reprise: true });
  [['D', d], ['A', a]].filter(([, m]) => m > 0).forEach(([p, m]) => {
    S.apports.push({ id: nouvelId(S), lot: id, personne: p, detenteur: p, montant: m });
    S.depenses.push({ id: nouvelId(S), lot: id, poste: 'Dépensé avant l’application', montant: m, par: p, date: o.date });
  });
  return id;
}
function venteAncienne(S, o) {
  const a = article(S, o.art); const qte = entier(o.qte, 'Quantité'), pu = entier(o.pu, 'Prix');
  const total = qte * pu, paye = Number(o.paye || 0);
  exiger(a && qte <= stockDe(S, a.id, o.v), 'Pas assez de stock : enregistrez d’abord la réception et la remise du stock.');
  exiger(Number.isInteger(paye) && paye >= 0 && paye <= total, 'Montant payé entre 0 et ' + total + '.');
  exiger(o.date, 'Date de la vente obligatoire.');
  if (paye < total) exiger(o.client && o.datePromise, 'Crédit : le nom du client et la date promise sont obligatoires.');
  const id = 'VTE-' + String(S.vteSuivante++).padStart(3, '0');
  const date = o.date + 'T12:00';
  S.ventes.push({ id, art: a.id, v: o.v, qte, pu, date, client: o.client || '', datePromise: paye < total ? o.datePromise : null, com: commissionDe(S, a, qte, pu, o.v) });
  if (paye) {
    // Argent pas encore remis : le délai de reversement part d'aujourd'hui
    S.paiements.push({ id: nouvelId(S), vente: id, montant: paye, date: o.remis ? date : MAINTENANT, par: o.v });
    if (o.remis && o.remis !== o.v) S.reversements.push({ id: nouvelId(S), de: o.v, vers: o.remis, montant: paye, date, confirme: date, ref: 'Reprise' });
  }
  const com = etatVente(S, S.ventes[S.ventes.length - 1]).comAcquise;
  if (o.comReglee && com) S.commissionsPayees.push({ id: nouvelId(S), v: o.v, lot: a.lot, montant: com, par: 'D', date });
  return id;
}

// Acceptation de la page de règles
const aAccepte = (S, p) => S.acceptations.find((a) => a.personne === p && a.version === S.versionRegles);
function accepter(S, p) {
  if (!aAccepte(S, p)) S.acceptations.push({ id: nouvelId(S), personne: p, version: S.versionRegles, date: MAINTENANT });
}
// Vol : aucun seuil, Désiré décide au cas par cas ce que le vendeur rembourse
function volsDe(S) {
  const stock = actifs(S, S.sorties).filter((s) => s.type === 'vol').map((s) => ({ ligne: s, lot: article(S, s.art).lot, chez: s.detenteur, quoi: s.qte + ' × ' + article(S, s.art).nom }));
  const argent = actifs(S, S.argentPerdu).filter((a) => a.motif === 'vol').map((a) => ({ ligne: a, lot: a.lot, chez: a.personne, quoi: a.montant + ' FCFA' }));
  return stock.concat(argent).map((x) => Object.assign(x, { id: x.ligne.id, aRembourser: x.ligne.aRembourser ?? null,
    recu: somme(actifs(S, S.remboursements).filter((r) => r.sortie === x.ligne.id), (r) => r.montant) }));
}
function deciderVol(S, o) {
  const x = volsDe(S).find((v) => v.id === o.id); const m = Number(o.montant);
  exiger(x && Number.isInteger(m) && m >= x.recu, 'Montant entier, au moins égal à ce qui est déjà reçu.');
  x.ligne.aRembourser = m;
}
function rembourser(S, o) {
  const x = volsDe(S).find((v) => v.id === o.id); const m = entier(o.montant, 'Montant');
  exiger(x && x.aRembourser !== null && m <= x.aRembourser - x.recu, 'Montant supérieur à ce qui reste à rembourser.');
  S.remboursements.push({ id: nouvelId(S), sortie: x.id, lot: x.lot, vers: o.vers || 'D', montant: m });
}
function donnerStock(S, o) {
  const qte = entier(o.qte, 'Quantité');
  const destinataire = S.personnes.find((x) => x.id === o.vers);
  if (destinataire.role === 'vendeur') exiger(!caisseVendeur(S, o.vers).bloque, 'Reversement en retard : pas de nouveau stock pour ce vendeur (Désiré peut débloquer).');
  exiger(qte <= stockDe(S, o.art, o.de), 'Pas assez de stock.');
  S.stock.push({ id: nouvelId(S), art: o.art, qte, de: o.de, vers: o.vers, date: MAINTENANT });
}
