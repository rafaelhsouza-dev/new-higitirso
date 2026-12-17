import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Política de privacidade", description: "Como a Higitirso trata os dados pessoais que nos envia através deste site.", path: "/privacidade" });

export default function PrivacidadePage() {
  return (
    <LegalPage title="Política de privacidade" text="Como tratamos os dados pessoais que nos envia através deste site." path="/privacidade" updated="dezembro de 2026">
      <h2>1. Responsável pelo tratamento</h2>
      <p>
        O responsável pelo tratamento dos dados pessoais recolhidos neste site é a {site.legalName} (marca Higitirso), NIF {site.nif}, com sede na {site.address.street},{" "}
        {site.address.postalCode} {site.address.city}. Para qualquer questão sobre os seus dados, contacte-nos por <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>2. Que dados recolhemos</h2>
      <p>Só recolhemos os dados que nos envia no formulário de pedido de proposta:</p>
      <ul>
        <li>nome, email e telefone;</li>
        <li>nome da empresa, NIF ou número de IVA, setor de atividade e volume aproximado;</li>
        <li>as soluções que procura e o texto da sua mensagem.</li>
      </ul>
      <p>Não lhe pedimos dados sensíveis. Por favor, não os inclua na mensagem.</p>
      <h2>3. Para que usamos os dados</h2>
      <p>
        Usamos estes dados apenas para responder ao seu pedido: esclarecer dúvidas, preparar e enviar propostas e acompanhar o contacto. Não os usamos para envio de
        publicidade sem a sua autorização, nem os vendemos ou cedemos a terceiros para fins comerciais.
      </p>
      <h2>4. Fundamento legal</h2>
      <p>
        O tratamento baseia-se no seu consentimento, dado ao enviar o formulário, e na realização de diligências pré-contratuais a seu pedido, nos termos do artigo
        6.º, n.º 1, alíneas a) e b), do Regulamento Geral sobre a Proteção de Dados (RGPD).
      </p>
      <h2>5. Durante quanto tempo guardamos os dados</h2>
      <p>
        Guardamos os dados durante o tempo necessário para responder ao pedido e acompanhar a relação comercial que dele resulte. Se não houver seguimento, apagamos os
        dados no prazo de dois anos após o último contacto, salvo se a lei nos obrigar a conservá-los por mais tempo.
      </p>
      <h2>6. Quem tem acesso aos dados</h2>
      <p>
        Os dados são tratados pela equipa da Higitirso. Para o site funcionar, recorremos a prestadores de serviços que tratam os dados por nossa conta, como o
        alojamento do site e o serviço de envio de email, sempre com garantias adequadas de segurança e confidencialidade.
      </p>
      <h2>7. Os seus direitos</h2>
      <p>Pode, a qualquer momento:</p>
      <ul>
        <li>aceder aos seus dados e pedir a sua correção;</li>
        <li>pedir que os apaguemos ou que limitemos o seu tratamento;</li>
        <li>opor-se ao tratamento e pedir a portabilidade dos dados;</li>
        <li>retirar o consentimento, sem que isso afete o tratamento feito até então.</li>
      </ul>
      <p>
        Para exercer estes direitos, escreva-nos para <a href={`mailto:${site.email}`}>{site.email}</a>. Tem também o direito de apresentar reclamação à Comissão Nacional
        de Proteção de Dados (<a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer">www.cnpd.pt</a>).
      </p>
      <h2>8. Cookies</h2>
      <p>
        Este site não usa cookies de análise, de publicidade ou de redes sociais. Os botões de Instagram, Facebook e WhatsApp são simples ligações e só carregam esses
        serviços se carregar neles.
      </p>
      <h2>9. Alterações</h2>
      <p>
        Podemos atualizar esta política quando for necessário. A versão em vigor é sempre a que está publicada nesta página. Veja também os{" "}
        <Link href="/termos">termos de utilização</Link>.
      </p>
    </LegalPage>
  );
}
