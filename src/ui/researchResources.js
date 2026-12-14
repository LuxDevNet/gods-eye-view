import { msg } from '../i18n/index.js';

export const RESEARCH_RESOURCES = Object.freeze([
  {
    name: 'Bellingcat',
    description: msg(
      'Open-source investigation guides, case studies and research methods.',
    ),
    url: 'https://www.bellingcat.com/',
    source: 'bellingcat.com',
  },
  {
    name: 'OpenSanctions',
    description: msg(
      'Sanctions, politically exposed persons and corporate accountability records.',
    ),
    url: 'https://www.opensanctions.org/',
    source: 'opensanctions.org',
  },
  {
    name: 'ICIJ Offshore Leaks',
    description: msg(
      'Offshore companies, foundations and trusts from ICIJ investigations.',
    ),
    url: 'https://offshoreleaks.icij.org/',
    source: 'icij.org',
  },
  {
    name: 'OCCRP',
    description: msg(
      'Cross-border investigative reporting on corruption and organized crime.',
    ),
    url: 'https://www.occrp.org/en',
    source: 'occrp.org',
  },
  {
    name: 'OSINT Framework',
    description: msg(
      'A directory of public research tools organized by investigation type.',
    ),
    url: 'https://osintframework.com/',
    source: 'osintframework.com',
  },
  {
    name: 'Awesome OSINT',
    description: msg(
      'A community-maintained catalog of open-source intelligence tools and resources.',
    ),
    url: 'https://github.com/jivoi/awesome-osint',
    source: 'GitHub · jivoi/awesome-osint',
  },
  {
    name: 'Bellingcat on GitHub',
    description: msg(
      'Open-source tools for archiving, geolocation and digital investigations.',
    ),
    url: 'https://github.com/bellingcat',
    source: 'GitHub · bellingcat',
  },
  {
    name: 'Conflict Investigations',
    description: msg(
      'Geolocation and verification tools used in public conflict research.',
    ),
    url: 'https://github.com/conflict-investigations',
    source: 'GitHub · conflict-investigations',
  },
]);
