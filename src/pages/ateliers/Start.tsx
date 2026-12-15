import { useRef, useState } from 'react';
import {
  Accordion,
  Alert,
  Button,
  Dialog,
  Grid,
  Heading,
  Link,
  OrderedList,
  Paragraph,
  StandaloneLink,
  UnorderedList,
} from '@amsterdam/design-system-react';
import { useNavigate } from 'react-router-dom';

import { YiviQr } from '../../components/YiviQr';
import type { YiviResult } from '../../yivi';

// Figma: "Registratie Ateliers en broedplaatsen - Start" + Dialog "Maak uzelf bekend"
export function Ateliers() {
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [yiviOpen, setYiviOpen] = useState(false);
  const [error, setError] = useState<string>();

  const openYivi = () => {
    setError(undefined);
    setYiviOpen(true);
    dialogRef.current?.showModal();
  };

  const onResult = (result: YiviResult) => {
    dialogRef.current?.close();
    navigate('/ateliers/bevestiging', { state: result });
  };

  const onError = (e: unknown) => {
    console.error(e);
    setError('Het delen van gegevens via Yivi is niet gelukt. Probeer het opnieuw.');
  };

  return (
    <>
      <Grid paddingTop="x-large" paddingBottom="2x-large" gapVertical="large">
        <Grid.Cell span="all">
          <Heading level={1}>Registratie Ateliers en Broedplaatsen</Heading>
        </Grid.Cell>

        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 7 }}>
          <Heading level={2} className="ams-mb-m">
            Hoe kunt u reageren op atelierruimte?
          </Heading>
          <Paragraph size="large">
            U heeft een account nodig bij Ateliers en Broedplaatsen. Het account maakt u hier aan. Het aanbod van
            atelierruimte vindt u op Makelpunt. Er gelden toetsingscriteria om in aanmerking te komen voor
            atelierruimte.
          </Paragraph>
        </Grid.Cell>

        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 4 }} start={{ narrow: 1, medium: 1, wide: 9 }}>
          <Heading level={2} className="ams-mb-m">
            Inloggen
          </Heading>
          <Paragraph size="large" className="ams-mb-m">
            Heeft u al een account, log dan in.
          </Paragraph>
          <Paragraph size="large">
            <Link
              href="/ateliers/inloggen"
              onClick={(e) => {
                e.preventDefault();
                navigate('/ateliers/inloggen');
              }}
            >
              Log in op Ateliers en Broedplaatsen
            </Link>
          </Paragraph>
        </Grid.Cell>

        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 7 }}>
          <Heading level={2} className="ams-mb-s">
            Kosten
          </Heading>
          <Paragraph className="ams-mb-xl">
            Een account voor Ateliers en Broedplaatsen kost € 25,00 voor een periode van 5 jaar.
          </Paragraph>

          <Heading level={2} className="ams-mb-s">
            Registreren
          </Heading>
          <Paragraph className="ams-mb-s">
            Registreer u met uw persoons- en contactgegevens en een gegeven over uw inkomen.
          </Paragraph>
          <Accordion headingLevel={3} className="ams-mb-xl">
            <Accordion.Section label="Waarom worden deze gegevens gevraagd?">
              <Paragraph className="ams-mb-s">
                Om in aanmerking te komen voor atelierruimte toetsen wij uw gegevens. Wij vragen:
              </Paragraph>
              <UnorderedList>
                <UnorderedList.Item>uw naam en geboortedatum, om u te kunnen registreren;</UnorderedList.Item>
                <UnorderedList.Item>uw e-mailadres en telefoonnummer, om contact met u op te nemen;</UnorderedList.Item>
                <UnorderedList.Item>
                  of uw inkomen lager is dan € 51.537, omdat er een inkomensgrens geldt voor atelierruimte. Uw
                  exacte inkomen deelt u niet.
                </UnorderedList.Item>
              </UnorderedList>
            </Accordion.Section>
          </Accordion>

          <Heading level={3} className="ams-mb-s">
            Optie 1: Gegevens via Yivi delen
          </Heading>
          <Paragraph className="ams-mb-m">
            Gebruik de Yivi-app en deel de gevraagde gegevens. Wij hoeven uw gegevens dan niet meer te controleren.
            U kunt gelijk reageren op ateliers.
          </Paragraph>
          <div className="yivi-button-bar ams-mb-m">
            <img src="/yivi-logo.svg" alt="Yivi" />
            <Button onClick={openYivi}>Vul gegevens in via Yivi</Button>
          </div>
          <Paragraph className="ams-mb-xl">
            Heeft u nog geen Yivi? Ga naar <Link href="https://yivi.app/#download">Yivi downloaden</Link> of bekijk de
            uitleg:{' '}
            <Link href="/ateliers/wat-is-yivi" onClick={(e) => { e.preventDefault(); navigate('/ateliers/wat-is-yivi'); }}>
              Wat is Yivi?
            </Link>
            .
          </Paragraph>

          <Heading level={3} className="ams-mb-s">
            Optie 2: Gegevens zelf invullen
          </Heading>
          <Paragraph className="ams-mb-m">
            Vul uw gegevens zelf in. Wij controleren deze eerst. Uw aanvraag wordt binnen 5 werkdagen behandeld.
            Daarna kunt u reageren op alle ateliers.
          </Paragraph>
          <Button variant="secondary" onClick={() => navigate('/ateliers/zelf-invullen')}>
            Vul alle gegevens zelf in
          </Button>
        </Grid.Cell>
      </Grid>

      <Dialog
        ref={dialogRef}
        heading="Maak uzelf bekend"
        closeButtonLabel="Sluiten"
        onClose={() => setYiviOpen(false)}
      >
        <Paragraph className="ams-mb-s">Doorloop de volgende stappen:</Paragraph>
        <OrderedList>
          <OrderedList.Item>Scan de QR-code hieronder met uw Yivi-app.</OrderedList.Item>
          <OrderedList.Item>
            Kies in uw Yivi-app of u de gevraagde gegevens wilt doorgeven voor een registratie voor Ateliers en
            Broedplaatsen.
          </OrderedList.Item>
        </OrderedList>
        {error && (
          <Alert heading="Er ging iets mis" headingLevel={2} severity="error" className="ams-mt-m">
            <Paragraph>{error}</Paragraph>
          </Alert>
        )}
        {yiviOpen && <YiviQr scenario="ateliers" onResult={onResult} onError={onError} />}
        <StandaloneLink href="/demo-gegevens" className="ams-mt-m">
          Nog geen demo-gegevens in uw Yivi-app?
        </StandaloneLink>
      </Dialog>
    </>
  );
}
