SFW Quotation and Invoice System — STEP 33: Installable PWA

මෙය APK/EXE එකක් නොවේ. Android, iPhone සහ Windows Browser එකෙන් Install කරන Web App එකක්.

INSTALL (GitHub Pages)
1. ZIP Extract කරන්න.
2. සියලු ගොනු / folders GitHub Pages website root එකට upload කරන්න.
   index.html, documents.html, site.webmanifest, sw.js, pwa-install.js,
   image/, cloud/, icons සියල්ලම එකම relative locations වල තිබිය යුතුයි.
3. GitHub website එක HTTPS URL එකෙන් විවෘත කර refresh කරන්න.
4. Android Chrome: Install App බොත්තම / Menu → Install app.
5. Windows Chrome / Edge: Install icon / menu → Install app.
6. iPhone Safari: Share → Add to Home Screen → Add.

OFFLINE
Install/first visit Internet තිබිය යුතුයි. Service Worker cache වූ පසු App තාවකාලිකව Offline විවෘත කර දැනට device එකේ ඇති දත්ත භාවිත කළ හැක.
Google Sheets Cloud Sync සඳහා Internet අවශ්‍යයි; Offline අතරතුර Save වූ දත්ත ස්වයංක්‍රීයව Google Cloud වෙත නොයැවේ. Online වූ පසු Save/Sync අතින් කරන්න.

SECURITY
PWA Installation මඟින් Google Cloud Backend එක ආරක්ෂා නොවේ. Public GitHub Pages URL එකට යන ඕනෑම කෙනෙකුට website's static code බලන්න පුළුවන්. SFG_ACCESS_KEY මෙයට embed කරලා නැහැ; පරිශීලකයා තම device එකට ඇතුළත් කළ යුතුයි.

WARNING
Browser site storage සහ installed PWA storage එක iPhone වල වෙන වෙනම තිබිය හැක. කලින් තිබෙන Saved Drafts Browser එකෙන් Export කර PWA එකේ Import කරන්න, නැතහොත් Cloud Sync කරන්න.
Website publish කළ පසුවත් GitHub Pages build propagation/cache update අවසන් වූ පසු නැවත Refresh කරන්න.
Do not manually delete browser storage or Service Workers before backing up local drafts.
