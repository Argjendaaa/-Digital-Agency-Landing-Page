/* ============================================================
   contact.js - JavaScript vetëm për faqen e Kontaktit
   (script.js kryesor importohet gjithashtu për navbar/dark mode)
   ============================================================ */

/* ==============================
   1. FORMA E KONTAKTIT (Demo)
   Përdor id-të cname, cemail, csubject, cmessage
   ('c' para emrit - shmang konfliktin me id-të e index.html)
   ============================== */
function submitContactPageForm() {

  const name = document.getElementById('cname').value.trim();
  const email = document.getElementById('cemail').value.trim();
  const subject = document.getElementById('csubject').value.trim();
  const message = document.getElementById('cmessage').value.trim();
  /* .value - vlera e fushës, .trim() - heq hapësirat e tepërta */

  /* Validim bazik - fushat e detyrueshme */
  if (!name || !email || !subject || !message) {
    alert('Ju lutem plotësoni të gjitha fushat!');
    return;
    /* return - ndalon funksionin këtu, nuk vazhdon më poshtë */
  }

  /* Validim i thjeshtë i email-it */
  if (!email.includes('@') || !email.includes('.')) {
    alert('Ju lutem shkruani një email të vlefshëm!');
    return;
  }

  /* Demo - nuk dërgon email real, vetëm simulon */
  alert('Faleminderit ' + name + '! Mesazhi juaj u dërgua me sukses.\nDo t\'ju kontaktojmë brenda 24 orëve.');

  /* Pastro formën pas dërgimit */
  document.getElementById('cname').value = '';
  document.getElementById('cemail').value = '';
  document.getElementById('csubject').value = '';
  document.getElementById('cmessage').value = '';
}

/* ==============================
   2. FAQ ACCORDION
   Hap/mbyll përgjigjet kur klikojmë pyetjen
   ============================== */
function toggleFaq(button) {
  /* button = elementi <button class="faq-question"> që u klikua */

  const answer = button.nextElementSibling;
  /* nextElementSibling - elementi tjetër menjëherë pas butonit (.faq-answer) */

  const isOpen = answer.classList.contains('open');
  /* Kontrollo nëse është aktualisht e hapur */

  /* Mbyll TË GJITHA pyetjet e tjera (vetëm njëra hapur njëherësh) */
  document.querySelectorAll('.faq-answer').forEach(function(a) {
    a.classList.remove('open');
  });
  document.querySelectorAll('.faq-question').forEach(function(q) {
    q.classList.remove('open');
  });

  /* Nëse nuk ishte e hapur, hape tani */
  if (!isOpen) {
    answer.classList.add('open');
    button.classList.add('open');
    /* Shton klasën 'open' - CSS bën animacionin e zgjerimit */
  }
  /* Nëse ishte e hapur, mbetet mbyllur (e kemi mbyllur më sipër) */
}