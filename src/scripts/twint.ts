// Pagamento TWINT con codice: il cliente paga l'importo con TWINT e scrive il codice dell'ordine
// (es. S-0012 o N-0034) nel messaggio del pagamento, così capiamo a chi appartiene.
// qr = immagine del QR TWINT dell'attività (site.twint.qr, in public/); se manca si vede un QR di prova.
import QRCode from 'qrcode';

export const mostraTwint = async (box: HTMLElement, cap: HTMLElement, o: { qr: string; codice: string; importo: number }) => {
  const chf = `CHF ${o.importo.toFixed(2)}`;
  if (o.qr) {
    box.innerHTML = '';
    box.append(Object.assign(document.createElement('img'), { src: o.qr, alt: 'QR TWINT' }));
  } else {
    box.innerHTML = await QRCode.toString(`ANTEPRIMA ${o.codice} ${chf}`, { type: 'svg', margin: 1 });
  }
  box.classList.add('ready');
  cap.innerHTML = '';
  const code = Object.assign(document.createElement('button'), { type: 'button', className: 'tw-code', title: 'Copia il codice' });
  code.append(Object.assign(document.createElement('b'), { textContent: o.codice }), Object.assign(document.createElement('small'), { textContent: 'Copia' }));
  code.addEventListener('click', () => {
    navigator.clipboard?.writeText(o.codice).then(() => { code.querySelector('small')!.textContent = '✓ Copiato'; }).catch(() => {});
  });
  const p = document.createElement('p');
  p.textContent = `Paga ${chf} con TWINT e scrivi questo codice nel messaggio del pagamento, così sappiamo che è il tuo ordine.`;
  cap.append(p, code);
  if (!o.qr) cap.append(Object.assign(document.createElement('p'), { className: 'tw-test', textContent: 'QR di prova, il QR TWINT vero arriva presto.' }));
};
