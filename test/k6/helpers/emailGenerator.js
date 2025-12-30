// Helper para geração de email aleatório (simulação de Faker)
// Observação: o runtime do k6 não permite importar pacotes do Node.js,
// portanto usamos um gerador leve compatível com k6.
export function generateRandomEmail() {
  const names = ['ana','bruno','carla','diego','eduardo','fabiana','guilherme','mariana'];
  const domains = ['example.com','test.com','mail.com','sample.org'];
  const name = names[Math.floor(Math.random() * names.length)];
  const suffix = Math.floor(Math.random() * 10000);
  const domain = domains[Math.floor(Math.random() * domains.length)];
  return `${name}${Date.now().toString().slice(-5)}${suffix}@${domain}`;
}
