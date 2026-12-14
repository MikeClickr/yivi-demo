import {
  Grid,
  Heading,
  Image,
  Link,
  Paragraph,
  Spotlight,
  StandaloneLink,
  UnorderedList,
} from '@amsterdam/design-system-react';
import { ChevronBackwardIcon } from '@amsterdam/design-system-react-icons';

import { AppLink } from '../../components/AppLink';

// Figma: "Wat is Yivi?" (node 20994:103800)
export function WatIsYivi() {
  return (
    <>
      <Grid paddingTop="large" paddingBottom="x-large">
        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} start={{ narrow: 1, medium: 1, wide: 3 }}>
          <StandaloneLink href="/ateliers" linkComponent={AppLink} icon={ChevronBackwardIcon} className="ams-mb-l">
            Terug
          </StandaloneLink>
          <Heading level={1}>Yivi: alleen de gegevens delen die nodig zijn</Heading>
        </Grid.Cell>
      </Grid>

      <div className="wat-is-yivi-hero">
        <Grid>
          <Grid.Cell span={{ narrow: 4, medium: 8, wide: 10 }} start={{ narrow: 1, medium: 1, wide: 2 }}>
            <Image
              src="/yivi-foto.jpg"
              alt="Iemand scant met de Yivi-app op een telefoon een QR-code op het scherm van een laptop."
              aspectRatio="16:9"
            />
          </Grid.Cell>
        </Grid>
        <Spotlight color="magenta">
          <Grid paddingBottom="2x-large">
            <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} start={{ narrow: 1, medium: 1, wide: 3 }}>
              <Paragraph size="large" color="inverse">
                Als u online iets wilt regelen met de gemeente moet u vaak inloggen met DigiD. Dan geeft u allerlei
                persoonlijke gegevens mee om te bewijzen wie u bent. Dat is niet altijd nodig. De gemeente Amsterdam
                vindt het belangrijk dat u bij inloggen zoveel mogelijk uw privacy beschermt. Dit kan met Yivi. Een
                app waarmee u alleen gegevens deelt die echt nodig zijn.
              </Paragraph>
            </Grid.Cell>
          </Grid>
        </Spotlight>
      </div>

      <Grid paddingVertical="2x-large" gapVertical="large" className="wat-is-yivi-content">
        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} start={{ narrow: 1, medium: 1, wide: 3 }}>
          <Heading level={2} size="level-1" className="ams-mb-m">
            Wat is Yivi?
          </Heading>
          <Paragraph size="large" className="ams-mb-m">
            Yivi is een app die u op uw mobiele telefoon kunt installeren. Met Yivi kunt u bewijzen wie u bent,
            zonder dat u onnodige gegevens over u zelf deelt. U ziet altijd wat een organisatie van u wil weten. Soms
            is het voldoende om aan te tonen dat u in Amsterdam woont of werkt. Bijvoorbeeld als u kunt meebeslissen
            over de stad. In andere gevallen zijn meer persoonsgegevens nodig, zoals burgerservicenummer of
            geboortedatum. U ziet altijd wat de organisatie van u wil weten. Uw gegevens staan veilig achter een
            pincode op uw mobiel en alléén op uw mobiel.
          </Paragraph>
          <Paragraph size="large" className="ams-mb-l">
            Yivi is ontwikkeld door de Stichting Privacy by Design. Bekijk onderstaande video en ontdek hoe u met Yivi
            uw privacy beschermt.
          </Paragraph>
          <a
            className="wat-is-yivi-video"
            href="https://vimeo.com/810896583/8f7e5cafe4"
            target="_blank"
            rel="noreferrer"
          >
            <Image src="/yivi-animatie.png" alt="Bekijk de animatie over Yivi (opent Vimeo in een nieuw venster)" />
          </a>
        </Grid.Cell>

        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} start={{ narrow: 1, medium: 1, wide: 3 }}>
          <Heading level={2} className="ams-mb-m">
            Verschillen tussen Yivi en DigiD
          </Heading>
          <Paragraph size="large" className="ams-mb-s">
            Dit zijn de belangrijkste verschillen:
          </Paragraph>
          <UnorderedList>
            <UnorderedList.Item>
              Met Yivi ziet u welke gegevens van u gevraagd worden als u inlogt. Met DigiD ziet u dit niet.
            </UnorderedList.Item>
            <UnorderedList.Item>
              Met Yivi kunt u verschillende gegevens delen zoals uw e-mailadres of woonadres en als dat nodig is uw
              burgerservicenummer. Dit is anders dan met DigiD: met DigiD deelt u altijd uw burgerservicenummer.
            </UnorderedList.Item>
            <UnorderedList.Item>Uw gegevens zijn alleen opgeslagen op uw telefoon.</UnorderedList.Item>
          </UnorderedList>
        </Grid.Cell>

        <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} start={{ narrow: 1, medium: 1, wide: 3 }}>
          <Heading level={2} className="ams-mb-m">
            Wilt u meer weten over Yivi?
          </Heading>
          <Paragraph size="large">
            Ga <Link href="https://yivi.app/">naar de website van Yivi</Link>.
          </Paragraph>
        </Grid.Cell>
      </Grid>
    </>
  );
}
