/* ============================================================
   PIXELFORGE — script.js (versioni bazik)
   E gjithë përmbajtja tashmë ekziston në HTML.
   JS-ja këtu shton VETËM sjellje (klikime, filtrim, validim).
============================================================= */

/* ---------- 1. MENU HAMBURGER (MOBILE) ---------- */
const hamburger = document.getElementById('hamburger');   // gjej butonin me 3 vija nga id-ja në HTML
const navLinks = document.getElementById('navLinks');       // gjej <nav id="navLinks">

hamburger.addEventListener('click', function () {           // kur useri klikon hamburger-in
  navLinks.classList.toggle('show');                           // shto "show" nëse s'e ka, hiqe nëse e ka (CSS e shfaq/fsheh)
});                                                               // mbyllje e event listener

/* ---------- 2. FILTRIMI I PORTFOLIOS ---------- */
const filterButtons = document.querySelectorAll('.filter-btn');   // gjej të gjithë butonat e filtrit (all/web/branding/app)
const portfolioCards = document.querySelectorAll('.portfolio-card'); // gjej të gjitha kartat e portfolios (6 karta, tashmë në HTML)

filterButtons.forEach(function (button) {                      // për çdo buton filtri
  button.addEventListener('click', function () {                  // kur klikohet ai buton specifik

    filterButtons.forEach(function (b) { b.classList.remove('active'); });  // hiq "active" nga TË GJITHË butonat fillimisht
    button.classList.add('active');                                          // shto "active" VETËM te butoni i klikuar tani

    const filter = button.getAttribute('data-filter');             // lexo vlerën e data-filter, p.sh. "web" ose "all"

    portfolioCards.forEach(function (card) {                       // për çdo kartë portfolio
      const category = card.getAttribute('data-category');            // lexo kategorinë e kësaj karte, p.sh. "web"
      if (filter === 'all' || filter === category) {                    // nëse filtri është "të gjitha" OSE përputhet me kategorinë
        card.classList.remove('hidden');                                   // shfaqe kartën (hiq class "hidden")
      } else {                                                               // përndryshe
        card.classList.add('hidden');                                         // fshihe kartën (shto class "hidden")
      }                                                                         // mbyllje e if/else
    });                                                                           // mbyllje e forEach mbi kartat
  });                                                                               // mbyllje e event listener
});                                                                                   // mbyllje e forEach mbi butonat

/* ---------- 3. NUMËRUESIT E STATISTIKAVE ---------- */
const statNumbers = document.querySelectorAll('.stat-number');   // gjej të 4 numrat (120, 95, 6, 98 — tashmë të shkruar në HTML)

statNumbers.forEach(function (el) {                               // për çdo numër statistike
  const target = parseInt(el.getAttribute('data-target'));           // lexo numrin final nga data-target (e njëjta vlerë si teksti aktual)
  let current = 0;                                                     // numri fillestar i numërimit
  el.textContent = '0';                                                  // fillo shfaqjen nga "0" (vetëm nëse JS punon, mbulon numrin real momentalisht)

  const interval = setInterval(function () {                          // ekzekuto këtë funksion çdo X milisekonda, në mënyrë të përsëritur
    current++;                                                           // rrit numrin aktual me 1
    el.textContent = current;                                             // shkruaj numrin e ri brenda elementit
    if (current >= target) {                                                // nëse arritëm ose kaluam numrin final
      clearInterval(interval);                                                // ndalo së përsërituri (përndryshe do të vazhdonte pafundësisht)
    }                                                                           // mbyllje e if
  }, 1200 / target);                                                              // koha mes çdo hapi: ~1.2 sekonda gjithsej, ndarë në "target" hapa
});                                                                                  // mbyllje e forEach

/* ---------- 4. VALIDIMI I FORMULARIT TË KONTAKTIT ---------- */
const form = document.getElementById('contactForm');            // gjej vetë <form id="contactForm">
const successMsg = document.getElementById('formSuccess');         // gjej mesazhin e suksesit (fshehur si default)

form.addEventListener('submit', function (e) {                    // kur useri klikon "Dërgo mesazhin"
  e.preventDefault();                                                // ndalo dërgimin real të formularit (s'kemi server pas kësaj faqeje)

  let isValid = true;                                                // variabël që mban nëse GJITHÇKA është e vlefshme

  isValid = checkNotEmpty('name', 'nameError', 'Ju lutem shkruani emrin.') && isValid;          // kontrollo emrin
  isValid = checkEmail() && isValid;                                                              // kontrollo email-in (funksion i veçantë)
  isValid = checkNotEmpty('subject', 'subjectError', 'Ju lutem shkruani subjektin.') && isValid;    // kontrollo subjektin
  isValid = checkNotEmpty('message', 'messageError', 'Ju lutem shkruani një mesazh.') && isValid;     // kontrollo mesazhin

  if (isValid) {                                                     // nëse TË GJITHA fushat kaluan validimin
    successMsg.classList.add('show');                                   // shfaq mesazhin e suksesit
    form.reset();                                                         // pastro të gjitha fushat e formularit
  }                                                                         // mbyllje e if
});                                                                            // mbyllje e event listener të submit

function checkNotEmpty(inputId, errorId, message) {              // funksion që kontrollon nëse një fushë s'është bosh
  const input = document.getElementById(inputId);                   // gjej input-in sipas id-së së dhënë (p.sh. "name")
  const error = document.getElementById(errorId);                     // gjej span-in e gabimit përkatës (p.sh. "nameError")
  const value = input.value.trim();                                     // lexo vlerën e shkruar, duke hequr hapësirat anash

  if (value === '') {                                                   // nëse pas heqjes së hapësirave mbetet bosh
    input.parentElement.classList.add('error');                           // shto class "error" te .form-group prind (kufi i kuq)
    error.textContent = message;                                            // shkruaj mesazhin e gabimit të dhënë si parametër
    return false;                                                             // kthe false — fusha s'është e vlefshme
  }                                                                             // mbyllje e if
  input.parentElement.classList.remove('error');                           // fusha ishte e mbushur — hiq çdo gabim të mëparshëm
  error.textContent = '';                                                     // pastro tekstin e gabimit
  return true;                                                                  // kthe true — fusha ËSHTË e vlefshme
}                                                                                   // mbyllje e checkNotEmpty

function checkEmail() {                                          // funksion i veçantë për email (kontrollon format, jo vetëm bosh/jo-bosh)
  const input = document.getElementById('email');                   // gjej fushën e email-it
  const error = document.getElementById('emailError');                // gjej span-in e gabimit të email-it
  const value = input.value.trim();                                     // lexo vlerën e shkruar

  const isEmpty = value === '';                                         // e vërtetë nëse fusha është plotësisht bosh
  const looksValid = value.includes('@') && value.includes('.');          // kontroll i thjeshtë: përmban "@" DHE "." (jo regex kompleks)

  if (isEmpty || !looksValid) {                                         // nëse është bosh OSE s'duket si email i vlefshëm
    input.parentElement.classList.add('error');                            // shto kufi të kuq te fusha
    error.textContent = isEmpty ? 'Ju lutem shkruani email-in.' : 'Ky email nuk duket i saktë.';  // zgjidh mesazhin sipas arsyes
    return false;                                                             // s'është e vlefshme
  }                                                                             // mbyllje e if
  input.parentElement.classList.remove('error');                           // email-i kaloi kontrollet — hiq gabimin
  error.textContent = '';                                                     // pastro tekstin e gabimit
  return true;                                                                  // kthe true — email-i ËSHTË i vlefshëm
}                                                                                   // mbyllje e checkEmail

/* ---------- 5. BUTONI "KTHEHU LART" ---------- */
const backToTop = document.getElementById('backToTop');          // gjej butonin "↑" nga id-ja

window.addEventListener('scroll', function () {                    // ekzekuto sa herë useri bën scroll në faqe
  if (window.scrollY > 500) {                                         // nëse ka zbritur më shumë se 500px nga maja
    backToTop.style.display = 'flex';                                    // shfaq butonin (display:flex e qendërzon shigjetën brenda)
  } else {                                                                // përndryshe (është ende afër majës së faqes)
    backToTop.style.display = 'none';                                       // fshihe butonin
  }                                                                           // mbyllje e if/else
});                                                                              // mbyllje e event listener të scroll

backToTop.addEventListener('click', function () {                  // kur klikohet butoni
  window.scrollTo({ top: 0, behavior: 'smooth' });                    // ktheje faqen në krye (top:0) me animacion të butë
});                                                                       // mbyllje e event listener të click