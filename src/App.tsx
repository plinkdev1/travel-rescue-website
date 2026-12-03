import { HomePage } from "./sections/Home";
import { Announcement, BackToTop, Footer, Header, NewsletterModal, SiteProvider } from "./sections/Chrome";
import { AccountPage, CitiesPage, ContactPage, FaqPage, HowPage, KitPage, NotFound, PartnersPage, StoryPage } from "./pages/Pages";
import { LegalPage } from "./pages/Legal";
import { useRoute } from "./router";

function Page({ parts }: { parts: string[] }) {
  const [first, second] = parts;
  switch (first) {
    case undefined:
      return <HomePage />;
    case "kits":
      return <KitPage slug={second ?? "comfort"} />;
    case "how-it-works":
      return <HowPage />;
    case "partners":
      return <PartnersPage />;
    case "cities":
      return <CitiesPage />;
    case "story":
      return <StoryPage />;
    case "contact":
      return <ContactPage />;
    case "faq":
      return <FaqPage />;
    case "legal":
      return <LegalPage slug={second} />;
    case "account":
      return <AccountPage />;
    default:
      return <NotFound />;
  }
}

export default function App() {
  const parts = useRoute();
  return (
    <SiteProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Announcement />
      <Header />
      <main id="main" key={parts.join("/")} className="fade-in">
        <Page parts={parts} />
      </main>
      <Footer />
      <BackToTop />
      <NewsletterModal />
    </SiteProvider>
  );
}
