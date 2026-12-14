import GuidedTour, { type Stop } from './GuidedTour';

function stops(it: boolean): Stop[] {
  const t = (en: string, italian: string) => (it ? italian : en);
  return [
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'workload',
      title: t('See what needs a decision', 'Individua le priorità'),
      text: t(
        'The workload combines documents waiting for review and approval. Operations leads can see where human decisions are needed.',
        'Il carico riunisce i documenti in attesa di revisione e approvazione. Il responsabile vede dove serve una decisione.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'activity',
      title: t('See incoming volume', 'Misura i volumi'),
      text: t(
        'Compare processing activity with the mix of document categories to plan the next review session.',
        'Confronta l’attività recente con la distribuzione per categoria per pianificare la prossima revisione.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'bottleneck',
      title: t('Locate approval delays', 'Individua i ritardi'),
      text: t(
        'Check which documents are still waiting for a decision and open the approvals list to investigate.',
        'Verifica i documenti ancora in attesa di decisione e apri le approvazioni per esaminarli.',
      ),
    },
    {
      chapter: t('Overview', 'Panoramica'),
      target: 'find',
      title: t('Search inside documents', 'Cerca nei documenti'),
      text: t(
        'Find a file by its name, supplier, extracted text or a value captured in its fields.',
        'Trova un file per nome, fornitore, testo estratto o valore contenuto nei campi.',
      ),
    },
    {
      chapter: t('Intake', 'Ricezione'),
      target: 'intake',
      title: t('Import sample invoice', 'Importa fattura di esempio'),
      text: t(
        'DOCXT creates a sample PDF in this browser. Personal files are disabled.',
        'DOCXT crea un PDF di esempio nel browser. I file personali sono disabilitati.',
      ),
    },
    {
      chapter: t('Intake', 'Ricezione'),
      target: 'start',
      title: t('Move files into processing', 'Avvia l’elaborazione'),
      text: t(
        'Start processing a received file and send it to review when ready. Download retrieves the original where available.',
        'Avvia l’elaborazione del file ricevuto e invialo in revisione quando è pronto. Puoi scaricare l’originale se disponibile.',
      ),
    },
    {
      chapter: t('Intake', 'Ricezione'),
      target: 'review',
      title: t('Separate exceptions from routine work', 'Organizza la revisione'),
      text: t(
        'Open the review queue or use Validation exceptions on the dashboard to isolate problem records. Check the source before correcting a value.',
        'Apri la coda o scegli le anomalie di convalida nel cruscotto per isolare le pratiche con problemi. Verifica la fonte prima di correggere un dato.',
      ),
    },
    {
      chapter: t('Workspace', 'Elaborazione'),
      target: 'source',
      title: t('Read the source', 'Leggi la fonte'),
      text: t(
        'The preview keeps the original available during review. Zoom and page controls help locate the supplier or a reference number.',
        'L’anteprima mantiene visibile l’originale. Zoom e comandi di pagina aiutano a trovare il fornitore o un riferimento.',
      ),
    },
    {
      chapter: t('Workspace', 'Elaborazione'),
      target: 'text',
      title: t('Check what was readable', 'Verifica il testo leggibile'),
      text: t(
        'Labeled text in TXT and searchable PDFs can supply field values. Images and scanned pages need manual review and entry.',
        'I valori possono provenire da testo con etichette in TXT e PDF ricercabili. Per immagini e scansioni serve l’inserimento manuale.',
      ),
    },
    {
      chapter: t('Workspace', 'Elaborazione'),
      target: 'fields',
      title: t('Check the extracted data', 'Controlla i dati estratti'),
      text: t(
        'The certificate template asks for an issuer. A reviewer can check the name against the original, then verify the certificate number and dates.',
        'Il modello richiede l’ente emittente. Si può confrontare il nome con l’originale e verificare numero e date del certificato.',
      ),
    },
    {
      chapter: t('Workspace', 'Elaborazione'),
      target: 'assign',
      title: t('Assign responsibility', 'Assegna la verifica'),
      text: t(
        'Set the reviewer and due date. Tags and notes keep extra context with the document during handover.',
        'Indica revisore e scadenza. Etichette e note accompagnano il documento durante il passaggio di consegne.',
      ),
    },
    {
      chapter: t('Workspace', 'Elaborazione'),
      target: 'checks',
      title: t('Resolve validation issues', 'Risolvi le anomalie'),
      text: t(
        'Template rules check required values and formats. Unresolved issues block approval so the reviewer knows what to correct.',
        'Le regole del modello verificano valori obbligatori e formati. Le anomalie bloccano l’approvazione e indicano cosa correggere.',
      ),
    },
    {
      chapter: t('Workspace', 'Elaborazione'),
      target: 'history',
      title: t('Read the processing history', 'Consulta la cronologia'),
      text: t(
        'Trace earlier changes and workflow decisions before submitting a reviewed file for approval.',
        'Verifica le modifiche e le decisioni precedenti prima di inviare il documento per l’approvazione.',
      ),
    },
    {
      chapter: t('Decisions', 'Decisioni'),
      target: 'approval',
      title: t('Keep the decision with a person', 'Affida la decisione al revisore'),
      text: t(
        'The approval queue shows who is responsible and when a decision is due. A reviewer can request a correction, reject or approve.',
        'La coda indica responsabile e scadenza. Si può chiedere una correzione, rifiutare o approvare.',
      ),
    },
    {
      chapter: t('Decisions', 'Decisioni'),
      target: 'reason',
      title: t('Return a document for correction', 'Richiedi una correzione'),
      text: t(
        'Rejection requires a reason. A reviewer can correct the returned document and submit it again. This example records no decision.',
        'Il rifiuto richiede un motivo. Il revisore può correggere il documento e ripresentarlo. La visita non registra decisioni.',
      ),
    },
    {
      chapter: t('Library', 'Archivio'),
      target: 'library',
      title: t('Retrieve the record', 'Ritrova il documento'),
      text: t(
        'Search and filter the library by category or status to find a document for a supplier enquiry or a later review.',
        'Ricerca e filtri per categoria o stato aiutano a rispondere a un fornitore o a recuperare un documento per un controllo.',
      ),
    },
    {
      chapter: t('Library', 'Archivio'),
      target: 'grid',
      title: t('Browse as cards', 'Sfoglia le schede'),
      text: t(
        'Switch from the table to cards to scan records visually and open a document in the workspace.',
        'Passa dalla tabella alle schede per individuare il documento e aprirlo nell’area di lavoro.',
      ),
    },
    {
      chapter: t('Library', 'Archivio'),
      target: 'bulk',
      title: t('Assign several files at once', 'Assegna più file'),
      text: t(
        'Select records to assign a category or reviewer together. These selections clear when you leave this step.',
        'Seleziona documenti per assegnare la stessa categoria o lo stesso revisore. La visita azzera la selezione al passo successivo.',
      ),
    },
    {
      chapter: t('Library', 'Archivio'),
      target: 'archive',
      title: t('Manage retention', 'Gestisci la conservazione'),
      text: t(
        'Archive selected documents to keep them on record. Deleting a selection requires a separate confirmation.',
        'Archivia i documenti selezionati per conservarli. L’eliminazione richiede una conferma separata.',
      ),
    },
    {
      chapter: t('Templates', 'Modelli'),
      target: 'templates',
      title: t('Standardize recurring documents', 'Uniforma i documenti ricorrenti'),
      text: t(
        'Create, edit or remove category templates to define which details reviewers should capture for each type of file.',
        'Crea, modifica o rimuovi modelli di categoria per definire i dati da raccogliere per ogni tipo di documento.',
      ),
    },
    {
      chapter: t('Templates', 'Modelli'),
      target: 'rules',
      title: t('Define a field', 'Definisci un campo'),
      text: t(
        'Choose its type, accepted labels, required status and validation rule. Add or remove fields as the document format changes.',
        'Scegli tipo, etichette, obbligatorietà e regola di convalida. Aggiungi o rimuovi campi quando cambia il formato.',
      ),
    },
    {
      chapter: t('Renewals', 'Rinnovi'),
      target: 'alerts',
      title: t('Read expiry reminders', 'Consulta i promemoria'),
      text: t(
        'The bell lists approaching deadlines and opens the corresponding documents for follow-up.',
        'La campanella elenca le scadenze e permette di aprire i documenti da verificare.',
      ),
    },
    {
      chapter: t('Renewals', 'Rinnovi'),
      target: 'tracker',
      title: t('Sort out deadlines', 'Distingui le scadenze'),
      text: t(
        'Separate expired records from those coming due. The reminder window is adjustable in Settings.',
        'Separa i documenti scaduti da quelli in scadenza. Puoi regolare l’anticipo del promemoria nelle impostazioni.',
      ),
    },
    {
      chapter: t('Renewals', 'Rinnovi'),
      target: 'renew',
      title: t('Track a replacement', 'Segui una sostituzione'),
      text: t(
        'Update renewal status and link a replacement document so the next reviewer can find the newer record.',
        'Aggiorna lo stato del rinnovo e collega il documento sostitutivo per consentire al revisore di trovare la versione aggiornata.',
      ),
    },
    {
      chapter: t('Renewals', 'Rinnovi'),
      target: 'calendar',
      title: t('Plan by month', 'Pianifica per mese'),
      text: t(
        'Use the calendar to group upcoming deadlines by month and open the documents needing follow-up.',
        'Raggruppa le scadenze per mese nel calendario e apri i documenti che richiedono un intervento.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'exports',
      title: t('Choose an export', 'Scegli un’esportazione'),
      text: t(
        'Choose the period and export all report rows or only approvals as CSV. Approved records are also available as JSON from the header.',
        'Scegli il periodo ed esporta in CSV tutti i risultati o le sole approvazioni. I documenti approvati sono disponibili anche in JSON nella testata.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'metrics',
      title: t('Review turnaround', 'Analizza i tempi'),
      text: t(
        'Check approval times and monthly volume alongside the split by category and workflow stage.',
        'Verifica tempi di approvazione e volumi mensili insieme alla distribuzione per categoria e fase di lavoro.',
      ),
    },
    {
      chapter: t('Reports', 'Rapporti'),
      target: 'issues',
      title: t('Identify recurring problems', 'Individua problemi ricorrenti'),
      text: t(
        'Use common validation exceptions and the expiry summary to decide which fields or renewals deserve a closer look.',
        'Consulta le anomalie più comuni e il riepilogo delle scadenze per individuare campi e rinnovi da verificare.',
      ),
    },
    {
      chapter: t('Settings', 'Impostazioni'),
      target: 'prefs',
      title: t('Set team defaults', 'Configura le preferenze'),
      text: t(
        'Configure the company profile, language, date format, default reviewer and reminder window.',
        'Imposta profilo aziendale, lingua, formato delle date, revisore predefinito e anticipo dei promemoria.',
      ),
    },
    {
      chapter: t('Settings', 'Impostazioni'),
      target: 'storage',
      title: t('Understand local storage', 'Dati nel browser'),
      text: t(
        'Records live in this browser. Resetting local data replaces your changes with the demonstration records.',
        'I documenti sono conservati in questo browser. Il ripristino sostituisce le modifiche con i dati dimostrativi.',
      ),
    },
  ];
}

const english = stops(false),
  italian = stops(true);
export function ProductTour({
  it,
  visit,
  compact,
}: {
  it: boolean;
  visit: (step: Stop | null) => void;
  compact?: boolean;
}) {
  return (
    <GuidedTour
      compact={compact}
      name="DOCXT"
      italian={it}
      visit={visit}
      steps={it ? italian : english}
      intro={
        it
          ? 'Segui un certificato dalla ricezione al rinnovo o scegli una funzione qui sopra. File e decisioni restano invariati.'
          : 'Follow a certificate from intake to renewal or choose a feature above. Files and decisions stay unchanged.'
      }
    />
  );
}
