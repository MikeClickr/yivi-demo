import {
  Alert,
  Breadcrumb,
  Grid,
  Heading,
  Icon,
  Link,
  Paragraph,
  StandaloneLink,
} from '@amsterdam/design-system-react';
import { InfoFillIcon, PlusIcon, WarningFillIcon } from '@amsterdam/design-system-react-icons';
import { Navigate } from 'react-router-dom';

import { AppLink } from '../../components/AppLink';
import { getLogin } from '../../session';

function Placeholder({ label }: { label?: string }) {
  return (
    <div className="portfolio-placeholder">
      <StandaloneLink href="#" icon={PlusIcon} onClick={(e) => e.preventDefault()}>
        Voeg toe
      </StandaloneLink>
      {label && <Paragraph>&nbsp;{label}</Paragraph>}
    </div>
  );
}

function StatusLink({ warning, children }: { warning?: boolean; children: string }) {
  return (
    <li className="portfolio-status-item">
      <Icon svg={warning ? WarningFillIcon : InfoFillIcon} className={warning ? 'status-warning' : 'status-info'} />
      <Link href="#" onClick={(e) => e.preventDefault()}>
        {children}
      </Link>
    </li>
  );
}

// Figma: "Mijn ABA - Portfolio"
export function AteliersPortfolio() {
  const login = getLogin();
  if (!login) return <Navigate to="/ateliers/inloggen" replace />;

  return (
    <Grid paddingTop="large" paddingBottom="2x-large" gapVertical="large">
      <Grid.Cell span={{ narrow: 4, medium: 8, wide: 7 }}>
        <Breadcrumb className="ams-mb-s">
          <Breadcrumb.Link href="/ateliers" linkComponent={AppLink}>
            Home
          </Breadcrumb.Link>
          <Breadcrumb.Link href="/ateliers/portfolio" linkComponent={AppLink}>
            Mijn portfolio
          </Breadcrumb.Link>
        </Breadcrumb>
        <Heading level={1} className="ams-mb-m">
          Mijn portfolio
        </Heading>
        <Paragraph size="large" className="ams-mb-l">
          Dit is uw portfolio waarin u uw artistieke kwaliteiten en ambities kunt laten zien.
        </Paragraph>
        <Alert heading="Creëer uw portfolio" headingLevel={2} className="ams-mb-l">
          <Paragraph>
            Laat uw werk zien in uw portfolio. Voeg uw kunstwerken, cv en erkenningen toe en geef inzicht in uw
            artistieke ambities.
          </Paragraph>
        </Alert>
        <Alert heading="Laat uw inkomen toetsen" headingLevel={2} severity="warning">
          <Paragraph className="ams-mb-s">
            Uw verzamelinkomen is nog niet getoetst. Zonder inkomenstoets kunt u niet reageren op ateliers en komt u
            niet in aanmerking voor een contractvernieuwing.
          </Paragraph>
          <Paragraph className="ams-mb-s">
            Laat uw verzamelinkomen toetsen met een{' '}
            <Link href="#" onClick={(e) => e.preventDefault()}>
              inkomensverklaring van de Belastingdienst
            </Link>
            .
          </Paragraph>
          <Paragraph>
            <Link href="#" onClick={(e) => e.preventDefault()}>
              Vraag inkomenstoets aan
            </Link>
          </Paragraph>
        </Alert>
      </Grid.Cell>

      <Grid.Cell span={{ narrow: 4, medium: 8, wide: 3 }} start={{ narrow: 1, medium: 1, wide: 10 }}>
        <aside aria-label="Status">
          <Heading level={2} size="level-5" className="ams-mb-xs">
            Status profiel
          </Heading>
          <ul className="portfolio-status ams-mb-m">
            <StatusLink>Mijn portfolio</StatusLink>
            <StatusLink warning>Mijn gegevens</StatusLink>
          </ul>
          <Heading level={2} size="level-5" className="ams-mb-xs">
            Status toetsing
          </Heading>
          <ul className="portfolio-status">
            <StatusLink warning>Inkomenstoets</StatusLink>
          </ul>
        </aside>
      </Grid.Cell>

      <Grid.Cell span="all">
        <Heading level={2} size="level-4" className="ams-mb-m">
          Uitgelicht kunstwerk
        </Heading>
        <Placeholder />
        <Heading level={2} size="level-4" className="ams-mb-m ams-mt-xl">
          Artistieke ambities
        </Heading>
        <Placeholder />
        <Heading level={2} size="level-4" className="ams-mb-m ams-mt-xl">
          Producties en presentaties
        </Heading>
        {[1, 2, 3, 4, 5].map((n) => (
          <Placeholder key={n} label={`(${n} van 5)`} />
        ))}
        <Heading level={2} size="level-4" className="ams-mb-m ams-mt-xl">
          Kunstgerelateerd cv
        </Heading>
        <Placeholder />
        <Heading level={2} size="level-4" className="ams-mb-m ams-mt-xl">
          Erkenningen
        </Heading>
        <Placeholder />
        <Heading level={2} size="level-4" className="ams-mb-m ams-mt-xl">
          Extra bijlage
        </Heading>
        <Placeholder />
      </Grid.Cell>
    </Grid>
  );
}
