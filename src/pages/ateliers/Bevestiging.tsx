import { Fragment, useState } from 'react';
import {
  Alert,
  Button,
  DescriptionList,
  Grid,
  Heading,
  OrderedList,
  Paragraph,
  StandaloneLink,
} from '@amsterdam/design-system-react';
import { useLocation } from 'react-router-dom';
import { AppLink } from '../../components/AppLink';

import type { YiviResult } from '../../yivi';

const LABELS: Record<string, string> = {
  'irma-demo.gemeente.personalData.fullname': 'Naam',
  'irma-demo.gemeente.personalData.dateofbirth': 'Geboortedatum',
  'irma-demo.sidn-pbdf.email.email': 'E-mailadres',
  'pbdf.sidn-pbdf.email.email': 'E-mailadres',
  'irma-demo.sidn-pbdf.mobilenumber.mobilenumber': 'Telefoonnummer',
  'pbdf.sidn-pbdf.mobilenumber.mobilenumber': 'Telefoonnummer',
  'irma-demo.cluis.inkomenConclusie.bracket': 'Inkomen',
  'irma-demo.cluis.inkomenConclusie.periode': 'Periode inkomen',
};

// Figma: "Registratie Ateliers en broedplaatsen - Bevestiging"
export function AteliersBevestiging() {
  const result = useLocation().state as YiviResult | undefined;
  const [paid, setPaid] = useState(false);

  if (!result) {
    return (
      <Grid paddingVertical="x-large">
        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} start={{ narrow: 1, medium: 1, wide: 2 }}>
          <Heading level={1} className="ams-mb-m">
            Bevestiging
          </Heading>
          <Paragraph className="ams-mb-m">Er zijn nog geen gegevens gedeeld.</Paragraph>
          <StandaloneLink href="/ateliers" linkComponent={AppLink}>
            Terug naar registreren
          </StandaloneLink>
        </Grid.Cell>
      </Grid>
    );
  }

  const approved = result.valid && result.outcome?.approved;

  return (
    <Grid paddingVertical="x-large">
      <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} start={{ narrow: 1, medium: 1, wide: 2 }}>
        <Heading level={1} className="ams-mb-l">
          Bevestiging
        </Heading>

        {approved ? (
          <Alert heading="Registratie ontvangen" headingLevel={2} severity="success" closeable closeButtonLabel="Sluiten" className="ams-mb-xl">
            <Paragraph>Uw aanvraag voor toegang tot Ateliers en Broedplaatsen is toegekend.</Paragraph>
            <Paragraph className="ams-mb-s">{result.outcome?.reason}</Paragraph>
            <Paragraph>Na betaling van de inschrijfkosten kunt u direct inloggen.</Paragraph>
          </Alert>
        ) : (
          <Alert heading="Registratie niet toegekend" headingLevel={2} severity="error" className="ams-mb-xl">
            <Paragraph>
              {result.valid
                ? result.outcome?.reason
                : 'De gedeelde gegevens konden niet worden gecontroleerd. Probeer het opnieuw.'}
            </Paragraph>
          </Alert>
        )}

        <Heading level={2} className="ams-mb-s">
          Gedeelde gegevens
        </Heading>
        <DescriptionList termsWidth="medium" className="ams-mb-xl">
          {Object.entries(result.attributes).map(([id, value]) => (
            <Fragment key={id}>
              <DescriptionList.Term>{LABELS[id] ?? id}</DescriptionList.Term>
              <DescriptionList.Description>
                {value}
              </DescriptionList.Description>
            </Fragment>
          ))}
        </DescriptionList>

        {approved && (
          <>
            <Heading level={2} className="ams-mb-m">
              Toegang na betaling
            </Heading>
            <Paragraph className="ams-mb-m">
              U kunt Ateliers en Broedplaatsen gebruiken als u de inschrijfkosten heeft betaald. De inschrijfkosten
              zijn € 25 en gelden voor 5 jaar. Dit doet u als volgt:
            </Paragraph>
            <OrderedList className="ams-mb-m">
              <OrderedList.Item>
                U betaalt de inschrijfkosten via iDEAL of creditcard. U kunt de betaling gelijk doen door te kiezen
                voor ‘Betaal inschrijfkosten’.
              </OrderedList.Item>
              <OrderedList.Item>De betaling wordt verwerkt door een betaalprovider.</OrderedList.Item>
              <OrderedList.Item>Na betaling kunt u direct inloggen en reageren op het aanbod.</OrderedList.Item>
            </OrderedList>
            <Paragraph className="ams-mb-l">
              Let op: Als u de inschrijfkosten niet betaalt, worden uw gegevens meteen verwijderd.
            </Paragraph>
            {paid ? (
              <Alert heading="Demo: betaling overgeslagen" headingLevel={2}>
                <Paragraph>In deze demo is de betaalstap niet ingebouwd. De flow is hier klaar.</Paragraph>
              </Alert>
            ) : (
              <Button onClick={() => setPaid(true)}>Betaal inschrijfkosten</Button>
            )}
          </>
        )}

        {!approved && (
          <StandaloneLink href="/ateliers" linkComponent={AppLink}>
            Terug naar registreren
          </StandaloneLink>
        )}
      </Grid.Cell>
    </Grid>
  );
}
