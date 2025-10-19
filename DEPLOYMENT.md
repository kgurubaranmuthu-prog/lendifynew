# LendifyPortal - IIS Deployment Guide

## Prerequisites

Before deploying to IIS, ensure you have:

1. **Windows Server** with IIS installed
2. **URL Rewrite Module 2.0** for IIS
   - Download from: https://www.iis.net/downloads/microsoft/url-rewrite
   - Install on the Windows Server

3. **Node.js** (for building the application)
   - Version 18 or higher

## Build Process

1. Navigate to the project directory:
```bash
cd /path/to/lendify-portal
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Build the production bundle:
```bash
npm run build
```

4. Verify the build completed successfully. You should see:
   - `dist/` folder created
   - `dist/index.html`
   - `dist/web.config`
   - `dist/assets/` folder with JS and CSS files

## IIS Configuration

### Step 1: Create Application Directory

1. Create a folder on your Windows Server:
```
C:\inetpub\wwwroot\lendify
```

2. Copy all contents from the `dist` folder to this directory

### Step 2: Configure IIS Site

1. Open **IIS Manager**

2. In the left panel, expand the server node and right-click **Sites**

3. Select **Add Website**

4. Configure the new website:
   - **Site name**: Lendify
   - **Physical path**: `C:\inetpub\wwwroot\lendify`
   - **Binding**:
     - Type: http (or https if you have SSL certificate)
     - IP address: All Unassigned
     - Port: 80 (or 443 for HTTPS)
     - Host name: lendify.yourdomain.com (optional)

5. Click **OK**

### Step 3: Configure Application Pool

1. In IIS Manager, click on **Application Pools**

2. Find the application pool for your site (usually has the same name)

3. Right-click and select **Basic Settings**

4. Set **.NET CLR version** to: **No Managed Code**

5. Click **OK**

### Step 4: Verify URL Rewrite Module

1. Click on your website in IIS Manager

2. In the center panel, you should see **URL Rewrite** icon

3. If you don't see it, install the URL Rewrite Module 2.0

### Step 5: Verify web.config

The `web.config` file should already be in your dist folder. It should contain:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="React Routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
            <add input="{REQUEST_URI}" pattern="^/(api)" negate="true" />
          </conditions>
          <action type="Rewrite" url="/" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
```

## Testing the Deployment

1. Open a web browser

2. Navigate to your configured URL:
   - http://localhost (if using default port)
   - http://lendify.yourdomain.com (if using hostname)

3. You should see the Lendify splash screen

4. Test navigation:
   - The app should load
   - Click through to onboarding
   - Try logging in
   - Navigate between pages

5. Test deep linking:
   - Try accessing a direct URL like `/home` or `/browse`
   - The app should load correctly (this verifies URL rewrite is working)

## Troubleshooting

### Issue: 404 Error on Page Refresh

**Solution**: This means URL Rewrite is not configured correctly.
- Verify URL Rewrite Module is installed
- Check that `web.config` is in the root of your site
- Restart IIS

### Issue: Static Assets Not Loading

**Solution**: Check MIME types are configured
- CSS files should be served as `text/css`
- JS files should be served as `application/javascript`

### Issue: Application Pool Crashes

**Solution**:
- Check Event Viewer for errors
- Ensure Application Pool is set to "No Managed Code"
- Verify folder permissions (IIS_IUSRS needs read access)

### Issue: Blank White Screen

**Solution**:
- Open browser console (F12) to check for JavaScript errors
- Verify all asset files are present in `dist/assets/`
- Clear browser cache and reload

## Performance Optimization

### Enable Compression

1. In IIS Manager, select your site

2. Open **Compression** feature

3. Enable both:
   - Static content compression
   - Dynamic content compression

### Enable Caching

1. Select your site in IIS Manager

2. Open **HTTP Response Headers**

3. Add cache-control headers for static assets:
   - Select `assets` folder
   - Add header: `Cache-Control: max-age=31536000`

## SSL/HTTPS Configuration (Optional)

1. Obtain an SSL certificate

2. In IIS Manager, right-click your site → **Edit Bindings**

3. Add a new binding:
   - Type: https
   - Port: 443
   - SSL certificate: Select your certificate

4. Update base URL in application if needed

## Monitoring

### Application Monitoring

1. Check IIS logs regularly:
   - Default location: `C:\inetpub\logs\LogFiles`

2. Monitor Application Pool:
   - Watch for crashes or recycling
   - Check memory usage

### User Access Logs

- Review IIS logs to track:
  - Page views
  - Error rates
  - Response times

## Updating the Application

When you need to update the application:

1. Build the new version:
```bash
npm run build
```

2. Stop the IIS site:
```powershell
Stop-Website -Name "Lendify"
```

3. Backup the current deployment:
```powershell
Copy-Item "C:\inetpub\wwwroot\lendify" "C:\backups\lendify-backup-$(Get-Date -Format 'yyyyMMdd')" -Recurse
```

4. Replace files in the deployment directory

5. Start the IIS site:
```powershell
Start-Website -Name "Lendify"
```

6. Clear application pool:
```powershell
Restart-WebAppPool -Name "Lendify"
```

## Security Considerations

1. **HTTPS**: Always use HTTPS in production

2. **Folder Permissions**:
   - IIS_IUSRS should have read-only access
   - Remove write permissions from web folder

3. **Headers**: Add security headers in IIS:
   - X-Frame-Options: DENY
   - X-Content-Type-Options: nosniff
   - Content-Security-Policy

4. **Firewall**: Configure Windows Firewall to allow only necessary ports

## Support

For issues or questions:
- Check IIS logs in Event Viewer
- Review browser console for client-side errors
- Contact the development team

## Checklist

- [ ] Node.js installed
- [ ] URL Rewrite Module installed on IIS
- [ ] Application built successfully
- [ ] Dist folder copied to IIS directory
- [ ] IIS site created and configured
- [ ] Application Pool set to "No Managed Code"
- [ ] web.config file present
- [ ] Site accessible via browser
- [ ] Deep linking works (URL rewrite functioning)
- [ ] All pages load correctly
- [ ] Static assets loading properly
- [ ] Compression enabled (optional)
- [ ] SSL configured (if using HTTPS)
