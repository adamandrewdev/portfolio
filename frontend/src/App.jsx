import PageStructure from "@structure/PageStructure";
import AboutPage from "@pages/about/AboutPage";
import ExperiencePage from "@pages/experience/ExperiencePage";
import { NavigationProvider } from "@context/NavigationContext";

const pages = [
  { id: "about", label: "About", component: AboutPage },
  { id: "experience", label: "Experience", component: ExperiencePage },
];

function App() {
  return (
    <NavigationProvider pages={pages}>
      <PageStructure>
        {pages.map(({ id, component: Page }) => (
          <section key={id} id={id}>
            <Page />
          </section>
        ))}
      </PageStructure>
    </NavigationProvider>
  );
}

export default App;
