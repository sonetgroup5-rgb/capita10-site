import site from '../data/site.json';
import { getCollection } from 'astro:content';

export const SITE_URL = site.url.replace(/\/$/, '');
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Páginas em HTML próprio dentro de public/ (fora do painel). */
export const PAGINAS_ESTATICAS = [{ caminho: '/palpites/', atualizado: '2026-12-07' }];

export const abs = (path: string) => `${SITE_URL}${path}`;
export const temValor = (v: unknown) => typeof v === 'string' ? v.trim() !== '' : v != null;

/** Páginas publicadas (rascunhos ficam de fora do site, do menu e do sitemap). */
export async function paginasPublicadas() {
  return getCollection('paginas', (p) => !p.data.rascunho);
}

/** Caminhos internos que existem. Links para páginas que ainda não existem são escondidos. */
export async function caminhosExistentes() {
  const pags = await paginasPublicadas();
  return new Set(['/', ...PAGINAS_ESTATICAS.map((p) => p.caminho), ...pags.map((p) => `/${p.data.slug}/`)]);
}

export async function filtrarLinks<T extends { link: string }>(links: T[]) {
  const existe = await caminhosExistentes();
  return links.filter((l) => !l.link.startsWith('/') || existe.has(l.link.split('#')[0]));
}

export const dataISO = (d: Date | string) => new Date(d).toISOString().slice(0, 10);
export const dataBR = (d: Date | string) =>
  new Date(d).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Schema da organização: campos vazios no site.json são omitidos (nunca publica dado em branco). */
export function organizationSchema() {
  const e = site.empresa;
  const a = site.atendimento;
  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.nome,
    alternateName: site.nomesAlternativos,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', '@id': `${SITE_URL}/#logo`, url: abs('/assets/logo-capita10.png'), caption: site.nome },
    image: { '@id': `${SITE_URL}/#logo` },
    description: site.descricao,
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsLanguage: 'pt-BR',
  };
  if (temValor(e.razaoSocial)) org.legalName = e.razaoSocial;
  if (temValor(e.cnpj)) org.taxID = e.cnpj;
  if (temValor(e.endereco)) org.address = e.endereco;
  if (temValor(a.email)) {
    org.contactPoint = {
      '@type': 'ContactPoint', contactType: 'customer support', email: a.email,
      availableLanguage: ['Portuguese'], areaServed: 'BR',
    };
  }
  if (temValor(e.portaria)) {
    org.hasCredential = {
      '@type': 'EducationalOccupationalCredential',
      name: `Autorização para exploração de apostas de quota fixa — Portaria SPA/MF nº ${e.portaria}`,
      credentialCategory: 'license',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Secretaria de Prêmios e Apostas do Ministério da Fazenda (SPA/MF)',
        url: 'https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas',
      },
    };
  }
  const redes = (site.redesSociais as string[]).filter(temValor);
  if (redes.length) org.sameAs = redes;
  return org;
}
