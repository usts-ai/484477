export const stats = [
  { id: 'demandes', label: 'Demandes actives', value: 47, change: '+12%', trend: 'up' as const },
  { id: 'documents', label: 'Documents recus', value: 312, change: '+28%', trend: 'up' as const },
  { id: 'conformite', label: 'Taux de conformite', value: 94, suffix: '%', change: '+3%', trend: 'up' as const },
  { id: 'delai', label: 'Delai moyen', value: 4.2, suffix: 'j', change: '-18%', trend: 'down' as const },
];

export const monthlyDemandes = [
  { month: 'Jan', value: 28 },
  { month: 'Fev', value: 35 },
  { month: 'Mar', value: 42 },
  { month: 'Avr', value: 38 },
  { month: 'Mai', value: 51 },
  { month: 'Juin', value: 47 },
];

export const documentStatus = [
  { label: 'Complets', value: 58, color: '#2E7D32' },
  { label: 'En attente', value: 24, color: '#002D62' },
  { label: 'Manquants', value: 12, color: '#FF6600' },
  { label: 'En analyse', value: 6, color: '#00AEEF' },
];

export const workflowStages = [
  { stage: 'Ouverture', count: 47 },
  { stage: 'Email auto', count: 42 },
  { stage: 'Reception docs', count: 35 },
  { stage: 'Analyse IA', count: 28 },
  { stage: 'Validation', count: 22 },
];

export const requests = [
  {
    id: 'ASS-2026-0847',
    client: 'Groupe Immobilier Lyon',
    projet: 'Residence Les Cedres',
    montant: '2,4 M EUR',
    statut: 'Analyse IA',
    progression: 72,
    date: '02 juin 2026',
    priorite: 'haute' as const,
  },
  {
    id: 'ASS-2026-0843',
    client: 'Batipro Construct',
    projet: 'Centre commercial Nord',
    montant: '8,1 M EUR',
    statut: 'Documents manquants',
    progression: 45,
    date: '01 juin 2026',
    priorite: 'haute' as const,
  },
  {
    id: 'ASS-2026-0839',
    client: 'SARL Martin & Fils',
    projet: 'Extension usine B',
    montant: '950 K EUR',
    statut: 'Conforme',
    progression: 100,
    date: '31 mai 2026',
    priorite: 'normale' as const,
  },
  {
    id: 'ASS-2026-0835',
    client: 'Promoteur Atlantique',
    projet: 'Immeuble bureaux R+8',
    montant: '5,7 M EUR',
    statut: 'Relance envoyee',
    progression: 58,
    date: '30 mai 2026',
    priorite: 'normale' as const,
  },
  {
    id: 'ASS-2026-0831',
    client: 'Eco Habitat Sud',
    projet: 'Lotissement eco-quartier',
    montant: '3,2 M EUR',
    statut: 'Nouvelle demande',
    progression: 15,
    date: '29 mai 2026',
    priorite: 'basse' as const,
  },
];

export const workflowSteps = [
  {
    step: 1,
    title: 'Ouverture de la demande',
    description: 'Le client soumet sa demande via le formulaire en ligne.',
    status: 'complete' as const,
    icon: 'form',
  },
  {
    step: 2,
    title: 'Email automatise',
    description: 'Envoi du template personnalise avec liste des documents requis.',
    status: 'complete' as const,
    icon: 'email',
  },
  {
    step: 3,
    title: 'Reception et classement',
    description: 'Documents renommes et classes selon le protocole predefini.',
    status: 'active' as const,
    icon: 'folder',
  },
  {
    step: 4,
    title: 'Analyse IA Claude',
    description: 'Verification technique automatique et detection des anomalies.',
    status: 'pending' as const,
    icon: 'ai',
  },
  {
    step: 5,
    title: 'Validation finale',
    description: 'Export du rapport synthetique et notification au client.',
    status: 'pending' as const,
    icon: 'check',
  },
];

export const recentDocuments = [
  { name: 'Plans_architecture_v3.pdf', dossier: 'ASS-2026-0847', type: 'Plan', statut: 'Analyse', date: 'Il y a 2h' },
  { name: 'Devis_travaux_structure.xlsx', dossier: 'ASS-2026-0843', type: 'Devis', statut: 'Manquant', date: 'Relance J+3' },
  { name: 'Attestation_decennale.pdf', dossier: 'ASS-2026-0839', type: 'Legal', statut: 'Valide', date: 'Il y a 1j' },
  { name: 'Rapport_sol_geotechnique.pdf', dossier: 'ASS-2026-0835', type: 'Etude', statut: 'Recu', date: 'Il y a 4h' },
  { name: 'Permis_construire_scan.pdf', dossier: 'ASS-2026-0831', type: 'Admin', statut: 'En attente', date: 'Il y a 6h' },
];

export const notifications = [
  { id: 1, text: '3 documents manquants detectes sur ASS-2026-0843', time: '5 min', type: 'warning' as const },
  { id: 2, text: 'Analyse IA terminee pour ASS-2026-0839', time: '12 min', type: 'success' as const },
  { id: 3, text: 'Nouvelle demande ASS-2026-0847 ouverte', time: '1h', type: 'info' as const },
  { id: 4, text: 'Relance automatique envoyee a Batipro Construct', time: '2h', type: 'info' as const },
];

export const navLinks = [
  { label: 'Vue ensemble', href: '#overview' },
  { label: 'Demandes', href: '#demandes' },
  { label: 'Documents', href: '#documents' },
  { label: 'Analytique', href: '#analytique' },
  { label: 'Processus IA', href: '#processus' },
];
