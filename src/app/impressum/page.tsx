import { cn } from "@/lib/utils";
import {
  impressum,
  contact,
  siteConfig,
} from "@/data/site-content";

export default function ImpressumPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1A1A1A] pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto mb-4 h-[2px] w-16 bg-[#C8102E]" />
            <h1 className="font-[DM_Sans] text-4xl font-bold text-white md:text-5xl">
              Impressum
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-[#1A1A1A]/80">
            {/* Firma */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Angaben gemäß § 5 TMG
              </h2>
              <p className="mt-3 leading-relaxed">
                {impressum.firma}
                <br />
                {contact.address.street}
                <br />
                {contact.address.zip} {contact.address.city}
              </p>
            </div>

            {/* Geschäftsführer */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Vertreten durch
              </h2>
              <p className="mt-3 leading-relaxed">
                Geschäftsführer:{" "}
                {impressum.geschaeftsfuehrer.join(", ")}
              </p>
            </div>

            {/* Kontakt */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Kontakt
              </h2>
              <p className="mt-3 leading-relaxed">
                Telefon: {contact.phone}
                <br />
                Fax: {contact.fax}
                <br />
                E-Mail:{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[#C8102E] no-underline hover:underline"
                >
                  {contact.email}
                </a>
              </p>
            </div>

            {/* Registereintrag */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Registereintrag
              </h2>
              <p className="mt-3 leading-relaxed">
                Registergericht: {impressum.registergericht}
                <br />
                Registernummer: {impressum.registernummer}
              </p>
            </div>

            {/* USt-ID */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Umsatzsteuer-ID
              </h2>
              <p className="mt-3 leading-relaxed">
                Umsatzsteuer-Identifikationsnummer gemäß § 27a
                Umsatzsteuergesetz: {impressum.ustId}
              </p>
            </div>

            {/* Datenschutzbeauftragter */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Datenschutzbeauftragter
              </h2>
              <p className="mt-3 leading-relaxed">
                {impressum.datenschutzbeauftragter}
              </p>
            </div>

            {/* Disclaimer */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Hinweis gemäß Steuerberatungsgesetz
              </h2>
              <p className="mt-3 leading-relaxed">{impressum.disclaimer}</p>
            </div>

            {/* Fotografie & Webdesign */}
            <div className="mb-10">
              <h2 className="font-[DM_Sans] text-xl font-bold text-[#1A1A1A]">
                Bildnachweise & Webdesign
              </h2>
              <p className="mt-3 leading-relaxed">
                Fotografie: {impressum.fotografie}
                <br />
                Webdesign: {impressum.webdesign}
                <br />
                Icons: {impressum.iconsLizenz}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
