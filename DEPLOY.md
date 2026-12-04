# Live karva mate guide (Synergy Hospital)

## Tunk ma

| Shu badlyu | Live par shu karvu |
|---|---|
| Fakt React (frontend) | `npm run build` karo ane `dist/` upload karo. Code ma kai badalvanu nathi. |
| Fakt backend | Badlayeli files j upload karo. `*.local.php` kyarey upload na karo. |
| Pahelivar aa navo code | Niche no "Pahelivar" vibhag pahela karo. |

Upload karta pahela hammesha server ni `public_html` ane database no backup lo.

## 1. Frontend (React)

```powershell
cd C:\Users\devde\Herd\synergy_hospital\synergy_react
```

```powershell
npm run build
```

`npm run build` live URL (`https://synergyhospital.co.in`, `.env.production` mathi) vapare chhe.
Local test mate alag command chhe: `npm run build:local` (`dist-local/` bane chhe, e kyarey upload na karvu).

`synergy_react/dist/` ni **andar ni** vastu server ni `public_html/` ma upload karo:

| Local | Server | Dhyan |
|---|---|---|
| `dist/index.html` | `public_html/index.html` | Replace |
| `dist/assets/*` | `public_html/assets/` | **Merge karo. Server nu `assets` folder kyarey delete na karo** (ema admin thi upload thayela images, docs, resumes chhe) |
| `dist/src/*` | `public_html/src/` | Pahelivar, ane pachi fakt images badlay tyare |
| `dist/js/*`, `dist/vite.svg` | `public_html/` | Merge |

`index.html` chhelle upload karo, jethi upload dariyan site tute nahi.

Server par `public_html/.htaccess` hoy to ene rehva do. Na hoy ane `/doctors` jevu page
refresh karta 404 aave to aa umero:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule ^ index.html [L]
</IfModule>
```

## 2. Backend: pahelivar (bahu jaruri)

Passwords have code mathi kadhi ne alag files ma mukya chhe. Server par e files
**pahela** banavo, pachi j navo code upload karo. Nahi to live site no database connect
nahi thay ane email nahi jay.

1. Server ni hal ni `admin_panel/application/config/database.php` mathi username, password,
   database name nondho. Email password hal ni `controllers/Save_Appointment.php` ma chhe.
2. Server par `admin_panel/application/config/database.local.php` banavo:

```php
<?php
defined('BASEPATH') OR exit('No direct script access allowed');

$db['default']['hostname'] = 'localhost';
$db['default']['username'] = 'LIVE_DB_USER';
$db['default']['password'] = 'LIVE_DB_PASSWORD';
$db['default']['database'] = 'LIVE_DB_NAME';
```

3. Tya j `secrets.local.php` banavo:

```php
<?php
defined('BASEPATH') OR exit('No direct script access allowed');
putenv('SMTP_PASSWORD=LIVE_EMAIL_PASSWORD');
```

4. Have aa badlayeli files upload karo:
   - `admin_panel/index.php`
   - `admin_panel/application/config/config.php`
   - `admin_panel/application/config/database.php`
   - `admin_panel/application/controllers/Apply_Job.php`
   - `admin_panel/application/controllers/Save_Appointment.php`
   - `admin_panel/application/controllers/Save_Estimate.php`
   - `admin_panel/application/controllers/Save_health_checkup.php`
5. Check karo: admin login, website par data, ane ek test appointment no email.

Live code local download pachi badlayo hoy to upar ni files upload karta pahela server
vali file sathe compare karo.

## 3. Kyarey upload na karvu

- `database.local.php`, `secrets.local.php` (local vali; server par potani alag chhe)
- `LocalValetDriver.php`, `spa.php` (fakt Herd mate)
- `database/`, `_backup_original/`, `.git/`, `.claude/`
- `synergy_react/` nu source, `node_modules/`, `dist-local/`
- Local database (live no data juno thai jashe)

## 4. Server par jagya khali karva

| Server par | Delete? |
|---|---|
| `src/assets/public_html/` (juni nested copy, lagbhag 480 MB) | Haa |
| `*.zip` (`src/assets/images/Images.zip`, `package.zip`, `assets/images/doctors/doctors.zip`, `admin_panel/assets/images/eventgallery.zip`) | Haa, jo koi link thi download na karavta ho |
| Juna `dist_old`, `dist-*.zip` | Haa |
| `admin_panel/phpmailer_debug.txt`, `admin_panel/test_mail.php` | Haa (`test_mail.php` ma password chhe) |
| `assets/index-*.js`, `assets/index-*.css` (juna build ni) | Haa, pan navi `index.html` ma je naam chhe e rakhvi |
| `assets/` aakhu | **Na** |
| `admin_panel/assets/` | **Na** (admin panel ni design ane blog images) |
| `src/` aakhu | **Na** (website ni ketlik images tyathi aave chhe) |

Delete karta pahela backup lo, ane pehla folder nu naam badli ne site check karo.
