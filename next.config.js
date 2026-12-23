// Génère un site entièrement statique dans out/ : aucun serveur Node en production.
export default {
  output: 'export',
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
}
