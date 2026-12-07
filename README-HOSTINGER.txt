APPVEXA SOLUTIONS - HOSTINGER UPLOAD GUIDE
==========================================

This zip contains the full AppVexa Solutions website (42 pages), ready
to upload to Hostinger shared hosting. No build step is needed - it is
plain HTML, CSS, images and JS.

HOW TO UPLOAD (Hostinger hPanel)
---------------------------------
1. Log in to Hostinger and open the File Manager for your domain.
2. Open the public_html folder.
   - If public_html already has files in it (e.g. a default page),
     delete the default files first. Do NOT delete public_html itself.
3. Upload this zip file into public_html.
4. Right-click the zip in File Manager and choose Extract.
   (Extract it in public_html itself, NOT into a new subfolder -
   index.html must end up directly inside public_html.)
5. Delete the zip file from the server after extracting.
6. Open your domain in a browser - the homepage should load.

WHAT IS INSIDE
--------------
- index.html, services.html, about.html, contact.html, faq.html
- 6 service pages + blog.html + 30 blog posts
- css/, js/, assets/ (logo, images, favicons)
- sitemap.xml, robots.txt, llms.txt
- .htaccess - makes the clean extensionless URLs work
  (/blog, /services, /blog/post-name) just like on Vercel.
  Without it, those links would show a 404 on Hostinger.

IMPORTANT NOTES
---------------
- The sitemap and page links currently point at
  https://appvexasolutions.vercel.app/
  Once the site is live on your Hostinger domain, tell Luna the
  domain name and she will repoint every link, canonical tag,
  sitemap entry and robots file to it.
- The Vercel site (appvexasolutions.vercel.app) keeps working
  until you decide to take it down - nothing here touches it.
- If your domain is brand new, DNS can take a few hours to
  point at Hostinger. The site works on Hostinger's temporary
  preview URL in the meantime.
