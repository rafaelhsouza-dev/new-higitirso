import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Termos de utilização", description: "As condições em que pode usar o site da Higitirso.", path: "/termos" });

export default function TermosPage() {
  return (
    <LegalPage title="Termos de utilização" text="As condições em que pode usar este site." path="/termos" updated="dezembro de 2026">
      <h2>1. Identificação</h2>
      <p>
        Este site pertence à {site.legalName} (marca Higitirso), NIF {site.nif}, com sede na {site.address.street}, {site.address.postalCode} {site.address.city}. Contacto:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> ou {site.phone.display} (chamada para a rede fixa nacional).
      </p>
      <h2>2. Objeto do site</h2>
      <p>
        Este site apresenta a empresa e as suas soluções e permite pedir informações e propostas. Não é uma loja online: não se fazem compras nem pagamentos através
        dele. Os preços, os prazos e as condições de cada fornecimento são indicados na proposta que enviamos em resposta ao seu pedido.
      </p>
      <h2>3. Informação sobre produtos</h2>
      <p>
        Fazemos os possíveis para que a informação publicada esteja correta e atualizada. As imagens são ilustrativas e a disponibilidade dos produtos pode variar. Em
        caso de dúvida, confirme connosco antes de encomendar.
      </p>
      <h2>4. Propriedade intelectual</h2>
      <p>
        Os textos, o logótipo, a marca HIGPRO e os restantes conteúdos deste site pertencem à Higitirso ou são usados com autorização dos respetivos titulares. As marcas
        de terceiros referidas pertencem aos seus donos. Não é permitido copiar ou reutilizar os conteúdos para fins comerciais sem autorização prévia por escrito.
      </p>
      <h2>5. Ligações externas</h2>
      <p>
        O site tem ligações para serviços de terceiros, como redes sociais, WhatsApp ou mapas. Não somos responsáveis pelo conteúdo nem pelas políticas desses serviços.
      </p>
      <h2>6. Dados pessoais</h2>
      <p>
        O tratamento dos dados que nos envia está descrito na <Link href="/privacidade">política de privacidade</Link>.
      </p>
      <h2>7. Reclamações e resolução de litígios</h2>
      <p>
        Pode apresentar reclamação no{" "}
        <a href={site.complaintsBook} target="_blank" rel="noopener noreferrer">
          Livro de Reclamações Eletrónico
        </a>
        . Em caso de litígio de consumo, o consumidor pode recorrer a uma entidade de resolução alternativa de litígios, como o Centro de Informação de Consumo e
        Arbitragem do Porto (
        <a href="https://www.cicap.pt" target="_blank" rel="noopener noreferrer">
          www.cicap.pt
        </a>
        ). Mais informação no Portal do Consumidor (
        <a href="https://www.consumidor.gov.pt" target="_blank" rel="noopener noreferrer">
          www.consumidor.gov.pt
        </a>
        ).
      </p>
      <h2>8. Lei aplicável</h2>
      <p>Estes termos regem-se pela lei portuguesa.</p>
    </LegalPage>
  );
}
