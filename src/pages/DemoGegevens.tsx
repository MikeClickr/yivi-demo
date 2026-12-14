import { useState, type FormEvent } from 'react';
import {
  Alert,
  Button,
  Field,
  Grid,
  Heading,
  Label,
  Paragraph,
  TextInput,
} from '@amsterdam/design-system-react';

import { YiviQr } from '../components/YiviQr';

const defaults = {
  firstnames: 'Vincent',
  familyname: 'Wesseling',
  dateofbirth: '12-04-1963',
  email: 'vincent@example.com',
  phone: '+31612345678',
  income: '32000',
  year: String(new Date().getFullYear() - 1),
};

type Fields = typeof defaults;

const labels: Record<keyof Fields, string> = {
  firstnames: 'Voornamen',
  familyname: 'Achternaam',
  dateofbirth: 'Geboortedatum (dd-mm-jjjj)',
  email: 'E-mailadres',
  phone: 'Mobiel telefoonnummer',
  income: 'Geregistreerd jaarinkomen (in euro’s)',
  year: 'Jaar van inkomen',
};

/** Zet demo-credentials (irma-demo) in de Yivi-app via de eigen Yivi-server. */
export function DemoGegevens() {
  const [values, setValues] = useState<Fields>(defaults);
  const [issuing, setIssuing] = useState<Fields>();
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(false);
    setError(false);
    setIssuing({ ...values });
  };

  return (
    <Grid paddingVertical="x-large" gapVertical="large">
      <Grid.Cell span={{ narrow: 4, medium: 8, wide: 7 }}>
        <Heading level={1} className="ams-mb-m">
          Demo-gegevens in uw Yivi-app
        </Heading>
        <Paragraph className="ams-mb-l">
          Voor de demo’s heeft u demo-gegevens nodig in uw Yivi-app: persoonsgegevens, een e-mailadres, een
          telefoonnummer en een geregistreerd jaarinkomen. Uit het inkomen wordt ook het afgeleide gegeven
          ‘lager dan € 51.537’ (of ‘€ 51.537 of hoger’) gemaakt; alleen dát wordt in de demo gedeeld. Zet een
          inkomen van € 51.537 of meer om de afwijzing te testen.
        </Paragraph>

        <form onSubmit={submit} className="ams-mb-xl">
          {(Object.keys(defaults) as (keyof Fields)[]).map((key) => (
            <Field key={key} className="ams-mb-m">
              <Label htmlFor={key}>{labels[key]}</Label>
              <TextInput
                id={key}
                value={values[key]}
                inputMode={key === 'income' || key === 'year' ? 'numeric' : undefined}
                type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              />
            </Field>
          ))}
          <Button type="submit">{issuing ? 'Nieuwe QR-code maken' : 'Zet gegevens in Yivi'}</Button>
        </form>
      </Grid.Cell>

      <Grid.Cell span={{ narrow: 4, medium: 8, wide: 5 }}>
        {done && (
          <Alert heading="Gegevens toegevoegd" headingLevel={2} severity="success" className="ams-mb-m">
            <Paragraph>De demo-gegevens staan nu in uw Yivi-app.</Paragraph>
          </Alert>
        )}
        {error && (
          <Alert heading="Niet gelukt" headingLevel={2} severity="error" className="ams-mb-m">
            <Paragraph>Het toevoegen is niet gelukt. Probeer het opnieuw.</Paragraph>
          </Alert>
        )}
        {issuing && !done && (
          <>
            <Heading level={2} className="ams-mb-s">
              Scan met uw Yivi-app
            </Heading>
            <YiviQr
              scenario="demo-gegevens"
              body={issuing}
              onResult={() => setDone(true)}
              onError={() => setError(true)}
            />
          </>
        )}
      </Grid.Cell>
    </Grid>
  );
}
