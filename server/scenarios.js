// Alle demo-scenario's op één plek. Een nieuwe demo toevoegen = hier een
// scenario toevoegen en in src/ een pagina maken die `startYiviSession('<id>')` aanroept.
//
// Attribuut-ID's komen uit https://portal.yivi.app/attribute-index (scheme `irma-demo`).

const DISCLOSE = 'https://irma.app/ld/request/disclosure/v2';
const ISSUE = 'https://irma.app/ld/request/issuance/v2';

export const ATTR = {
  fullname: 'irma-demo.gemeente.personalData.fullname',
  dateofbirth: 'irma-demo.gemeente.personalData.dateofbirth',
  emailDemo: 'irma-demo.sidn-pbdf.email.email',
  emailReal: 'pbdf.sidn-pbdf.email.email',
  phoneDemo: 'irma-demo.sidn-pbdf.mobilenumber.mobilenumber',
  phoneReal: 'pbdf.sidn-pbdf.mobilenumber.mobilenumber',
  // Afgeleid inkomensgegeven ("lager dan € …"): het exacte bedrag wordt niet gedeeld.
  incomeBracket: 'irma-demo.cluis.inkomenConclusie.bracket',
  incomePeriod: 'irma-demo.cluis.inkomenConclusie.periode',
  income: 'irma-demo.amsterdam.incomeStatement.income',
  incomeYear: 'irma-demo.amsterdam.incomeStatement.year',
  incomeDate: 'irma-demo.amsterdam.incomeStatement.date',
};

// Inkomensgrens voor Ateliers en Broedplaatsen: inkomen moet lager zijn dan dit bedrag.
export const ATELIER_INCOME_LIMIT = Number(process.env.ATELIER_INCOME_LIMIT ?? 51537);
const limitText = `€ ${ATELIER_INCOME_LIMIT.toLocaleString('nl-NL')}`;

// Waarden van het afgeleide attribuut. Yivi (Idemix) kan geen "kleiner dan"-bewijs maken
// over het exacte bedrag; daarom geeft de uitgever het afgeleide gegeven als eigen attribuut uit.
export const BRACKET_BELOW = `lager dan ${limitText}`;
export const BRACKET_ABOVE = `${limitText} of hoger`;

/** Leid het inkomensgegeven af uit het exacte bedrag (gebeurt bij de uitgever, niet bij de verzoeker). */
export const deriveBracket = (income) => (income < ATELIER_INCOME_LIMIT ? BRACKET_BELOW : BRACKET_ABOVE);

/** Zet een inkomen-string ("32000", "€ 32.000", "32.000,00") om naar een getal. */
export function parseEuro(value) {
  if (value == null) return NaN;
  const cleaned = String(value).replace(/[^\d,.-]/g, '');
  // Nederlandse notatie: punt = duizendtal, komma = decimaal
  const normalized = cleaned.includes(',')
    ? cleaned.replace(/\./g, '').replace(',', '.')
    : cleaned.replace(/\.(?=\d{3}(\D|$))/g, '');
  return Number(normalized);
}

export const scenarios = {
  // Figma: "Registratie Ateliers en broedplaatsen"
  ateliers: {
    title: 'Registratie Ateliers en Broedplaatsen',
    request: () => ({
      '@context': DISCLOSE,
      disclose: [
        [[ATTR.fullname, ATTR.dateofbirth]],
        [[ATTR.emailDemo], [ATTR.emailReal]],
        [[ATTR.phoneDemo], [ATTR.phoneReal]],
        // Alleen het afgeleide gegeven, nooit het exacte inkomen
        [[ATTR.incomeBracket, ATTR.incomePeriod]],
      ],
    }),
    evaluate(attrs) {
      const bracket = attrs[ATTR.incomeBracket];
      const ok = bracket === BRACKET_BELOW;
      return {
        approved: ok,
        limit: ATELIER_INCOME_LIMIT,
        reason: ok
          ? 'Uw inkomen voldoet aan de voorwaarden.'
          : `Uw inkomen is niet lager dan ${limitText}.`,
      };
    },
  },

  // Figma: "ABA - Inloggen met Yivi of e-mailadres": alleen e-mailadres delen.
  'ateliers-login': {
    title: 'Inloggen Ateliers en Broedplaatsen',
    request: () => ({
      '@context': DISCLOSE,
      disclose: [[[ATTR.emailDemo], [ATTR.emailReal]]],
    }),
    evaluate(attrs) {
      const email = attrs[ATTR.emailDemo] ?? attrs[ATTR.emailReal];
      return { approved: Boolean(email), reason: email ? 'Ingelogd.' : 'Geen e-mailadres gedeeld.' };
    },
  },

  // Zet demo-gegevens in de Yivi-app (uitgifte door de eigen server).
  'demo-gegevens': {
    title: 'Demo-gegevens in Yivi zetten',
    request: (input = {}) => {
      const firstnames = input.firstnames || 'Vincent';
      const familyname = input.familyname || 'Wesseling';
      const income = parseEuro(input.income || '32000');
      const year = String(input.year || new Date().getFullYear() - 1);
      return {
      '@context': ISSUE,
      credentials: [
        {
          credential: 'irma-demo.gemeente.personalData',
          attributes: {
            initials: firstnames.split(/\s+/).map((n) => `${n[0]}.`).join(''),
            firstnames,
            prefix: '',
            familyname,
            fullname: `${firstnames} ${familyname}`,
            gender: 'M',
            nationality: 'Nederlandse',
            surname: familyname,
            dateofbirth: input.dateofbirth || '12-04-1963',
            cityofbirth: 'Amsterdam',
            countryofbirth: 'Nederland',
            over12: 'Yes', over16: 'Yes', over18: 'Yes', over21: 'Yes', over65: 'No',
            bsn: '999999990',
            digidlevel: 'Substantieel',
          },
        },
        {
          credential: 'irma-demo.sidn-pbdf.email',
          attributes: {
            email: input.email || 'vincent@example.com',
            domain: (input.email || 'vincent@example.com').split('@')[1] ?? 'example.com',
          },
        },
        {
          credential: 'irma-demo.sidn-pbdf.mobilenumber',
          attributes: { mobilenumber: input.phone || '+31612345678' },
        },
        {
          credential: 'irma-demo.amsterdam.incomeStatement',
          attributes: {
            income: String(income),
            year,
            date: new Date().toISOString().slice(0, 10),
          },
        },
        {
          // Afgeleid gegeven, uitgegeven naast het exacte bedrag
          credential: 'irma-demo.cluis.inkomenConclusie',
          attributes: {
            periode: `01-01-${year} t/m 31-12-${year}`,
            inkomen: String(income),
            bracket: deriveBracket(income),
            bron: 'Belastingdienst (demo)',
            bronLogo: '',
            beleidsbepaler: 'Gemeente Amsterdam (demo)',
          },
        },
      ],
      };
    },
  },
};
