ZOE ACCESSORIES AND GIFTS — IIS DEPLOYMENT
====================================

1. ONCE PER VPS
   Install Git and IIS. Install the ASP.NET Core 10 Windows x64 Hosting Bundle.
   If it is already installed and working for your other ASP.NET 10 sites, keep it.
   No SDK is needed on the VPS because publish/ contains a compiled release.

2. CREATE THE DNS NAME
   Register a hostname and point its A record to your VPS public IPv4 address.
   Suggested name: zoe-accessories.duckdns.org (not registered or verified here).
   The hostname below is an editable example. All sites can use one IP with different IIS host bindings.

3. OPEN WINDOWS POWERSHELL AS ADMINISTRATOR ON THE VPS
   Copy each command as a separate line. Use Notepad if RDP merges lines.

   New-Item -ItemType Directory -Path "C:\Sites\BusinessWebsites" -Force
   & "C:\Program Files\Git\cmd\git.exe" clone --depth 1 --branch main https://github.com/bilalbaddah23/zoe-accessories.git "C:\Sites\BusinessWebsites\zoe-accessories"
   powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:\Sites\BusinessWebsites\zoe-accessories\deployment\Install-IIS.ps1" -HostName "zoe-accessories.duckdns.org"

   The installer uses only this site's own IIS application pool and publish folder.
   IIS site: ArtisanZoeAccessories
   Physical path: C:\Sites\BusinessWebsites\zoe-accessories\publish
   Confirm TCP ports 80 and 443 are permitted by Windows and the VPS provider firewall.

4. TEST HTTP BEFORE REQUESTING A CERTIFICATE
   Open http://YOUR-REGISTERED-HOSTNAME/ and check images, collection, product and bag.

5. ENABLE HTTPS
   Run your existing simple-acme wacs.exe as Administrator on the VPS.
   Create a certificate from IIS bindings. Select ONLY ArtisanZoeAccessories and its hostname.
   Let simple-acme validate over HTTP and install the certificate into IIS.
   Verify the HTTPS binding is port 443, has the exact hostname, and uses SNI.
   Verify automatic renewal is scheduled and test https://YOUR-REGISTERED-HOSTNAME/.
   Keep port 80 available for certificate renewals.

6. OPTIONAL HTTP-TO-HTTPS REDIRECT AFTER HTTPS WORKS
   Create publish\appsettings.Production.json on the VPS containing:
   {"Site":{"ForceHttps":true,"AllowSearchEngines":false}}
   Recycle only ArtisanZoeAccessories's application pool. The configuration file is ignored by Git.
   Keep indexing disabled for this demo; enable it only after owner approval and final content review.

7. LATER UPDATES — DOWNLOAD ONLY CHANGES
   powershell.exe -NoProfile -ExecutionPolicy Bypass -File "C:\Sites\BusinessWebsites\zoe-accessories\deployment\Update-Website.ps1"
   Refresh with Ctrl+F5. Do not clone again. The update script requires a clean checkout and uses fast-forward updates.
   If you change source yourself, rebuild the compiled release before pushing: deployment\Build.ps1 (SDK required).

CONTACT MODE: Facebook messages: copy the prepared request, open the official profile, tap Message and paste it yourself.
PRICES: Only source-supported USD prices appear; unknown prices require confirmation. No stock invented.
This release has not been installed on the VPS by this local build.
