ADVSEC website v3 - how to put it in place
==========================================

1. SAVE TWO THINGS FROM THE OLD contact.html FIRST
   Open the old contact.html in VS Code and copy the Proton email link and the Signal QR image
   line. Paste them into the new contact\index.html where it says:
       <!-- PASTE FROM THE OLD contact.html: the Proton email link and the Signal QR image -->
   (If the QR image lives in the old assets folder, keep that file.)

2. DELETE THE OLD PAGES AND FILES
   about.html  camera-fax.html  contact.html  index.html  partners.html  pdf-forensic-lab.html
   silo-cleaner.html  script.js  style.css  Main_image_v2.dzi  Main_image_v2_files\  iFencing\
   KEEP: .git  .gitattributes  resources\ (privacy policy and terms PDFs)  license.rsl
         assets\ until you've checked nothing in it is still needed (the Signal QR, logos)

3. COPY IN THE NEW SITE
   Everything in this zip goes into the website folder (replace 404.html, success.html,
   robots.txt and sitemap.xml when asked). resources\ gets SiteDeck_Brochure.pdf added.

4. LOOK AT IT ON THE LAPTOP
   VS Code > Terminal > New Terminal (it opens in the website folder), then:
       python -m http.server 8000
   Open  http://localhost:8000  in your browser. Ctrl+C in the terminal stops it.
   Two things only work once it's on Netlify: the contact form, and the redirects in _redirects
   (old links like /silo-cleaner landing on the new pages).

5. COMMIT AND PUSH (Netlify publishes it)
       git add -A
       git status
       git commit -m "New site: ADVSEC home, SiteDeck, Our Site Audits, PDF Library Cleanup"
       git push

AFTER IT'S LIVE
   * Send the contact form once yourself to check it arrives.
   * Try https://adv-sec-conn.com/silo-cleaner - it should land on PDF Library Cleanup.
   * Still to do: rewrite the privacy policy and terms PDFs.
