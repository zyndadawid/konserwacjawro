import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import PublicationEthics from "./PublicationEthics";
import "./pages.css";

export default function Policy() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#misja-i-zakres") {
      document.getElementById("misja-i-zakres")?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash, location.key]);

  return (
    <main className="page policy-page">
      <h1 className="page-title">Polityka czasopisma</h1>
      <p>
        Czasopismo <strong>„KonserwacjaWRO. Szkło. Witraż. Ceramika”</strong> dąży do tego, by stać się recenzowanym periodykiem naukowo-artystycznym, wydawanym przez Katedrę Konserwacji i Restauracji Ceramiki i Szkła Akademii Sztuk Pięknych im. Eugeniusza Gepperta we Wrocławiu. Redakcja prowadzi działalność wydawniczą zgodnie z zasadami rzetelności naukowej, przejrzystości procesu publikacyjnego oraz przestrzegania standardów etycznych obowiązujących w komunikacji naukowej.
      </p>
      <p>
        Polityka czasopisma określa podstawowe zasady funkcjonowania periodyku, cele wydawnicze oraz obowiązki autorów, recenzentów i członków redakcji. Jej celem jest zapewnienie wysokiej jakości publikowanych materiałów oraz wspieranie rozwoju badań nad dziedzictwem kulturowym związanym ze szkłem, ceramiką i witrażami.
      </p>
      <h2 id="misja-i-zakres">Misja i zakres</h2>
      <p>
        Misją czasopisma <strong>„KonserwacjaWRO. Szkło. Witraż. Ceramika”</strong> jest upowszechnianie wyników badań naukowych oraz wymiana doświadczeń z zakresu historii, technologii, konserwacji i restauracji szkła, ceramiki i witraży. Czasopismo stanowi forum współpracy badaczy, konserwatorów-restauratorów dzieł sztuki, muzealników, technologów, artystów oraz przedstawicieli innych dyscyplin zajmujących się ochroną i interpretacją dziedzictwa kulturowego.
      </p>
      <p>
        Publikowane są oryginalne artykuły naukowe, opracowania dotyczące badań oraz prac konserwatorskich i restauratorskich, komunikaty naukowe, recenzje oraz sprawozdania z wydarzeń naukowych i artystycznych. Redakcja dąży do prezentowania prac o wysokiej wartości merytorycznej, opartych na aktualnej wiedzy i zgodnych z dobrymi praktykami badawczymi i konserwatorskimi.
      </p>
      <p>
        Szczególne miejsce w profilu czasopisma zajmuje problematyka ochrony obiektów wykonanych ze szkła i ceramiki, a także witraży, obejmująca zagadnienia historii sztuki i rzemiosła, technologii materiałów, badań laboratoryjnych, metod konserwacji i restauracji, dokumentacji, profilaktyki konserwatorskiej oraz współczesnej twórczości artystycznej wykorzystującej te materiały.
      </p>
      <p>
        Czasopismo wspiera interdyscyplinarny charakter badań oraz współpracę środowiska akademickiego, instytucji kultury i konserwatorów-praktyków. Publikowane teksty mają służyć rozwojowi wiedzy, wymianie doświadczeń oraz popularyzacji dobrych praktyk w zakresie ochrony dziedzictwa kulturowego.
      </p>
      <PublicationEthics />
    </main>
  );
}
