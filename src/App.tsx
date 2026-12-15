import { Grid, Page, PageFooter, PageHeader, Paragraph, StandaloneLink } from '@amsterdam/design-system-react';
import { useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { AppLink } from './components/AppLink';
import { Home } from './pages/Home';
import { Ateliers } from './pages/ateliers/Start';
import { AteliersBevestiging } from './pages/ateliers/Bevestiging';
import { AteliersZelfInvullen } from './pages/ateliers/ZelfInvullen';
import { WatIsYivi } from './pages/ateliers/WatIsYivi';
import { DemoGegevens } from './pages/DemoGegevens';
import { AteliersInloggen } from './pages/ateliers/Inloggen';
import { AteliersPortfolio } from './pages/ateliers/Portfolio';
import { clearLogin, getLogin } from './session';

function Uitloggen() {
  const navigate = useNavigate();
  useEffect(() => {
    clearLogin();
    navigate('/ateliers/inloggen', { replace: true });
  }, [navigate]);
  return null;
}

export function App() {
  const { pathname } = useLocation();
  const brandName = pathname.startsWith('/ateliers') ? 'Ateliers en Broedplaatsen' : "Yivi-demo's";
  const [login, setLoginState] = useState(getLogin);
  useEffect(() => {
    const update = () => setLoginState(getLogin());
    window.addEventListener('login-change', update);
    return () => window.removeEventListener('login-change', update);
  }, []);
  const loggedInAteliers = login && pathname.startsWith('/ateliers');

  return (
    <>
      <div className="demo-banner" role="note">
        Demo-omgeving — er worden alleen demo-gegevens (irma-demo) gebruikt.
      </div>
      <Page>
        <PageHeader
          brandName={brandName}
          logoLink="/"
          logoLinkComponent={AppLink}
          logoAccessibleName="Gemeente Amsterdam logo"
          menuButtonText="Pagina’s"
          menuItems={
            loggedInAteliers ? (
              <>
                <PageHeader.MenuLink href="/ateliers/portfolio" linkComponent={AppLink} fixed>
                  {login.email}
                </PageHeader.MenuLink>
                <PageHeader.MenuLink href="#" fixed>
                  Aanbod
                </PageHeader.MenuLink>
                <PageHeader.MenuLink href="#" fixed>
                  Mijn reacties
                </PageHeader.MenuLink>
                <PageHeader.MenuLink href="/ateliers/uitloggen" linkComponent={AppLink} fixed>
                  Log uit
                </PageHeader.MenuLink>
              </>
            ) : (
              <>
                <PageHeader.MenuLink href="/">Alle demo’s</PageHeader.MenuLink>
                <PageHeader.MenuLink href="/demo-gegevens">Demo-gegevens in Yivi</PageHeader.MenuLink>
              </>
            )
          }
          noMenuButtonOnWideWindow={false}
        />
        <main id="inhoud">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/demo-gegevens" element={<DemoGegevens />} />
            <Route path="/ateliers" element={<Ateliers />} />
            <Route path="/ateliers/bevestiging" element={<AteliersBevestiging />} />
            <Route path="/ateliers/zelf-invullen" element={<AteliersZelfInvullen />} />
            <Route path="/ateliers/wat-is-yivi" element={<WatIsYivi />} />
            <Route path="/ateliers/inloggen" element={<AteliersInloggen />} />
            <Route path="/ateliers/portfolio" element={<AteliersPortfolio />} />
            <Route path="/ateliers/uitloggen" element={<Uitloggen />} />
          </Routes>
        </main>
        <PageFooter>
          <PageFooter.Spotlight>
            <Grid paddingVertical="x-large">
              <Grid.Cell span={{ narrow: 4, medium: 6, wide: 6 }}>
                <Paragraph color="inverse" size="small">
                  <strong>Contact</strong>
                </Paragraph>
                <Paragraph color="inverse">
                  Hebt u een vraag en kunt u het antwoord niet vinden op deze website? Neem dan contact op met
                  Ateliers en Broedplaatsen.
                </Paragraph>
                <StandaloneLink color="inverse" href="#">
                  Contactgegevens en openingstijden
                </StandaloneLink>
              </Grid.Cell>
            </Grid>
          </PageFooter.Spotlight>
          <PageFooter.Menu>
            <PageFooter.MenuLink href="#">Over deze site</PageFooter.MenuLink>
            <PageFooter.MenuLink href="#">Privacy</PageFooter.MenuLink>
            <PageFooter.MenuLink href="#">Toegankelijkheid</PageFooter.MenuLink>
            <PageFooter.MenuLink href="#">Cookies op deze site</PageFooter.MenuLink>
          </PageFooter.Menu>
        </PageFooter>
      </Page>
    </>
  );
}
