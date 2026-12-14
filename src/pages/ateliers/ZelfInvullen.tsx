import { Grid, Heading, Paragraph, StandaloneLink } from '@amsterdam/design-system-react';
import { AppLink } from '../../components/AppLink';

export function AteliersZelfInvullen() {
  return (
    <Grid paddingVertical="x-large">
      <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }}>
        <Heading level={1} className="ams-mb-m">
          Gegevens zelf invullen
        </Heading>
        <Paragraph className="ams-mb-m">
          Het formulier om gegevens zelf in te vullen is geen onderdeel van deze demo. Gebruik optie 1 om de flow
          met Yivi te doorlopen.
        </Paragraph>
        <StandaloneLink href="/ateliers" linkComponent={AppLink}>
          Terug naar registreren
        </StandaloneLink>
      </Grid.Cell>
    </Grid>
  );
}
