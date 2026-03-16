import { contact, impressum } from "@/data/site-content";

export default function DatenschutzPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#1A1A1A] pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto mb-4 h-[2px] w-16 bg-[#C8102E]" />
            <h1 className="font-[DM_Sans] text-4xl font-bold text-white md:text-5xl">
              Datenschutzerklärung
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-[#1A1A1A]/80 [&_h2]:font-[DM_Sans] [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#1A1A1A] [&_h3]:font-[DM_Sans] [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-[#1A1A1A]">
            {/* 1. Verantwortlicher */}
            <div className="mb-10">
              <h2>1. Verantwortlicher</h2>
              <p className="mt-3 leading-relaxed">
                Verantwortlicher im Sinne der Datenschutz-Grundverordnung
                (DSGVO) ist:
              </p>
              <p className="mt-2 leading-relaxed">
                {impressum.firma}
                <br />
                {contact.address.street}
                <br />
                {contact.address.zip} {contact.address.city}
                <br />
                Telefon: {contact.phone}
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

            {/* 2. Datenschutzbeauftragter */}
            <div className="mb-10">
              <h2>2. Datenschutzbeauftragter</h2>
              <p className="mt-3 leading-relaxed">
                Unser Datenschutzbeauftragter ist:{" "}
                {impressum.datenschutzbeauftragter}
              </p>
            </div>

            {/* 3. Erhebung und Speicherung */}
            <div className="mb-10">
              <h2>
                3. Erhebung und Speicherung personenbezogener Daten sowie Art
                und Zweck von deren Verwendung
              </h2>

              <h3 className="mt-6">a) Beim Besuch der Website</h3>
              <p className="mt-3 leading-relaxed">
                Beim Aufrufen unserer Website werden durch den auf Ihrem
                Endgerät zum Einsatz kommenden Browser automatisch Informationen
                an den Server unserer Website gesendet. Diese Informationen
                werden temporär in einem sogenannten Logfile gespeichert.
                Folgende Informationen werden dabei ohne Ihr Zutun erfasst und
                bis zur automatisierten Löschung gespeichert:
              </p>
              <ul className="mt-3 list-disc pl-6">
                <li>IP-Adresse des anfragenden Rechners</li>
                <li>Datum und Uhrzeit des Zugriffs</li>
                <li>Name und URL der abgerufenen Datei</li>
                <li>
                  Website, von der aus der Zugriff erfolgt (Referrer-URL)
                </li>
                <li>
                  Verwendeter Browser und ggf. das Betriebssystem Ihres Rechners
                </li>
                <li>Name Ihres Access-Providers</li>
              </ul>
              <p className="mt-3 leading-relaxed">
                Die genannten Daten werden durch uns zu folgenden Zwecken
                verarbeitet: Gewährleistung eines reibungslosen
                Verbindungsaufbaus der Website, Gewährleistung einer
                komfortablen Nutzung unserer Website, Auswertung der
                Systemsicherheit und -stabilität sowie zu weiteren
                administrativen Zwecken. Die Rechtsgrundlage für die
                Datenverarbeitung ist Art. 6 Abs. 1 S. 1 lit. f DSGVO.
              </p>

              <h3 className="mt-6">b) Bei Nutzung unseres Kontaktformulars</h3>
              <p className="mt-3 leading-relaxed">
                Bei Fragen jeglicher Art bieten wir Ihnen die Möglichkeit, mit
                uns über ein auf der Website bereitgestelltes Formular Kontakt
                aufzunehmen. Dabei ist die Angabe einer gültigen
                E-Mail-Adresse erforderlich, damit wir wissen, von wem die
                Anfrage stammt und um diese beantworten zu können. Weitere
                Angaben können freiwillig getätigt werden. Die
                Datenverarbeitung zum Zwecke der Kontaktaufnahme mit uns erfolgt
                nach Art. 6 Abs. 1 S. 1 lit. a DSGVO auf Grundlage Ihrer
                freiwillig erteilten Einwilligung.
              </p>
            </div>

            {/* 4. Cookies */}
            <div className="mb-10">
              <h2>4. Cookies</h2>
              <p className="mt-3 leading-relaxed">
                Wir setzen auf unserer Seite Cookies ein. Hierbei handelt es
                sich um kleine Dateien, die Ihr Browser automatisch erstellt und
                die auf Ihrem Endgerät gespeichert werden, wenn Sie unsere
                Seite besuchen. Cookies richten auf Ihrem Endgerät keinen
                Schaden an, enthalten keine Viren, Trojaner oder sonstige
                Schadsoftware. In dem Cookie werden Informationen abgelegt, die
                sich jeweils im Zusammenhang mit dem spezifisch eingesetzten
                Endgerät ergeben. Dies bedeutet jedoch nicht, dass wir dadurch
                unmittelbar Kenntnis von Ihrer Identität erhalten.
              </p>
            </div>

            {/* 5. Google Fonts */}
            <div className="mb-10">
              <h2>5. Google Fonts</h2>
              <p className="mt-3 leading-relaxed">
                Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten
                sogenannte Google Fonts. Die Google Fonts sind lokal
                installiert. Eine Verbindung zu Servern von Google findet dabei
                nicht statt.
              </p>
            </div>

            {/* 6. Google Maps */}
            <div className="mb-10">
              <h2>6. Google Maps</h2>
              <p className="mt-3 leading-relaxed">
                Auf unserer Website verlinken wir auf Google Maps, den
                Kartendienst von Google Ireland Limited. Dies ermöglicht es
                Ihnen, unseren Standort einfach zu finden. Wenn Sie auf den Link
                klicken, werden Sie auf die Website von Google Maps
                weitergeleitet, wobei die Datenschutzbestimmungen von Google
                gelten.
              </p>
            </div>

            {/* 7. Betroffenenrechte */}
            <div className="mb-10">
              <h2>7. Ihre Rechte</h2>
              <p className="mt-3 leading-relaxed">
                Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie
                betreffenden personenbezogenen Daten:
              </p>
              <ul className="mt-3 list-disc pl-6">
                <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                <li>
                  Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)
                </li>
                <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Recht auf Widerspruch (Art. 21 DSGVO)</li>
              </ul>
              <p className="mt-3 leading-relaxed">
                Sie haben zudem das Recht, sich bei einer
                Datenschutz-Aufsichtsbehörde über die Verarbeitung Ihrer
                personenbezogenen Daten durch uns zu beschweren.
              </p>
            </div>

            {/* 8. Aktualität */}
            <div className="mb-10">
              <h2>8. Aktualität und Änderung dieser Datenschutzerklärung</h2>
              <p className="mt-3 leading-relaxed">
                Diese Datenschutzerklärung ist aktuell gültig und hat den
                Stand März 2026. Durch die Weiterentwicklung unserer Website und
                Angebote darüber oder aufgrund geänderter gesetzlicher
                beziehungsweise behördlicher Vorgaben kann es notwendig werden,
                diese Datenschutzerklärung zu ändern.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
