import { useRef, useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  Grid,
  Heading,
  Link,
  OrderedList,
  Paragraph,
  StandaloneLink,
} from '@amsterdam/design-system-react';
import { useNavigate } from 'react-router-dom';

import { YiviQr } from '../../components/YiviQr';
import { setLogin } from '../../session';
import type { YiviResult } from '../../yivi';

// Figma: "ABA - Inloggen met Yivi of e-mailadres" + Dialog "Maak uzelf bekend"
export function AteliersInloggen() {
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [yiviOpen, setYiviOpen] = useState(false);
  const [error, setError] = useState<string>();
  const [emailInfo, setEmailInfo] = useState(false);

  const openYivi = () => {
    setError(undefined);
    setYiviOpen(true);
    dialogRef.current?.showModal();
  };

  const onResult = (result: YiviResult) => {
    const email = Object.values(result.attributes)[0];
    if (!result.valid || !email) {
      setError('Inloggen met Yivi is niet gelukt. Probeer het opnieuw.');
      return;
    }
    dialogRef.current?.close();
    setLogin({ email });
    navigate('/ateliers/portfolio');
  };

  const go = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <>
      <Grid paddingTop="x-large" paddingBottom="2x-large" gapVertical="large">
        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 6 }} start={{ narrow: 1, medium: 1, wide: 2 }}>
          <Heading level={1} size="level-2" className="ams-mb-xl">
            Welkom bij Ateliers en Broedplaatsen
          </Heading>

          <Heading level={2} className="ams-mb-s">
            Inloggen
          </Heading>
          <Paragraph className="ams-mb-xl">Login om toegang te krijgen tot uw portfolio.</Paragraph>

          <Heading level={3} className="ams-mb-s">
            Inloggen met Yivi
          </Heading>
          <Paragraph className="ams-mb-m">Gebruik uw Yivi-app om in te loggen.</Paragraph>
          <div className="yivi-button-bar ams-mb-xl">
            <img src="/yivi-logo.svg" alt="Yivi" />
            <Button onClick={openYivi}>Login met Yivi</Button>
          </div>

          <Heading level={3} className="ams-mb-s">
            Inloggen met e-mailadres
          </Heading>
          <Paragraph className="ams-mb-m">Login met uw e-mailadres + wachtwoord en uw authenticatie-app.</Paragraph>
          <Button variant="secondary" onClick={() => setEmailInfo(true)}>
            Log in met e-mailadres
          </Button>
          {emailInfo && (
            <Alert heading="Niet in deze demo" headingLevel={2} className="ams-mt-m">
              <Paragraph>Inloggen met e-mailadres en wachtwoord is geen onderdeel van deze demo. Gebruik Yivi.</Paragraph>
            </Alert>
          )}
        </Grid.Cell>

        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 4 }} start={{ narrow: 1, medium: 1, wide: 8 }}>
          <Heading level={2} className="ams-mb-m">
            Registreren
          </Heading>
          <Paragraph size="large" className="ams-mb-m">
            Heeft u nog geen account? Registreer u dan eerst.
          </Paragraph>
          <Paragraph size="large">
            <Link href="/ateliers" onClick={go('/ateliers')}>
              Registratie Ateliers en Broedplaatsen
            </Link>
          </Paragraph>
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
            Kies in uw Yivi-app of u de gevraagde gegevens wilt doorgeven om in te loggen in Ateliers en
            Broedplaatsen.
          </OrderedList.Item>
        </OrderedList>
        {error && (
          <Alert heading="Er ging iets mis" headingLevel={2} severity="error" className="ams-mt-m">
            <Paragraph>{error}</Paragraph>
          </Alert>
        )}
        {yiviOpen && (
          <YiviQr
            scenario="ateliers-login"
            onResult={onResult}
            onError={() => setError('Inloggen met Yivi is niet gelukt. Probeer het opnieuw.')}
          />
        )}
        <StandaloneLink href="/demo-gegevens" className="ams-mt-m">
          Nog geen demo-gegevens in uw Yivi-app?
        </StandaloneLink>
      </Dialog>
    </>
  );
}
