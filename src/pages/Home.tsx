import { Card, Grid, Heading, Paragraph } from '@amsterdam/design-system-react';
import { AppLink } from '../components/AppLink';

const demos = [
  {
    href: '/ateliers',
    title: 'Registratie Ateliers en Broedplaatsen',
    text: 'Deel naam, e-mailadres, telefoonnummer en of uw inkomen onder de grens ligt, om een account aan te maken.',
  },
  {
    href: '/ateliers/inloggen',
    title: 'Inloggen bij Ateliers en Broedplaatsen',
    text: 'Log in met Yivi door alleen uw e-mailadres te delen, en kom op uw portfolio.',
  },
  {
    href: '/demo-gegevens',
    title: 'Demo-gegevens in uw Yivi-app zetten',
    text: 'Eerst doen: laad persoonsgegevens, e-mailadres, telefoonnummer en inkomen (demo) in uw Yivi-app.',
  },
];

export function Home() {
  return (
    <Grid paddingVertical="x-large" gapVertical="large">
      <Grid.Cell span="all">
        <Heading level={1} className="ams-mb-m">
          Yivi-demo’s
        </Heading>
        <Paragraph size="large">
          Werkende demo’s met de Yivi-app en demo-gegevens. Zet de Yivi-app in ontwikkelaarsmodus en verbind uw
          telefoon met hetzelfde wifi-netwerk als deze computer.
        </Paragraph>
      </Grid.Cell>
      {demos.map((d) => (
        <Grid.Cell key={d.href} span={{ narrow: 4, medium: 4, wide: 6 }}>
          <Card>
            <Card.HeadingGroup>
              <Heading level={2} size="level-3">
                <Card.Link href={d.href} linkComponent={AppLink}>
                  {d.title}
                </Card.Link>
              </Heading>
            </Card.HeadingGroup>
            <Paragraph>{d.text}</Paragraph>
          </Card>
        </Grid.Cell>
      ))}
    </Grid>
  );
}
