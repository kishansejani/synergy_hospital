# Synergy Hospital

- `admin_panel/` : CodeIgniter 3 backend (admin + API)
- `synergy_react/` : React (Vite) frontend
- `assets/` : shared images ane documents

## Local setup (Laravel Herd + MySQL 8)

1. Project ne Herd folder ma `synergy_hospital` name thi mukvo.
2. MySQL ma `synergylatest` database banavi dump import karvo (dump repo ma nathi).
3. `admin_panel/application/config/` ma:
   - `database.local.example.php` ni copy `database.local.php`
   - `secrets.local.example.php` ni copy `secrets.local.php`
4. `synergy_react/.env.development` ma lakhvu: `VITE_SITE_URL=http://synergy_hospital.test`
5. Frontend: `cd synergy_react`, `npm install`, `npm run dev` (http://localhost:8003)

Admin panel: http://synergy_hospital.test/admin_panel/

`npm run build` pachi http://synergy_hospital.test par build site chale chhe.
Local build mate `.env.production.local` ma local URL set chhe; live mate build
karta pahela e file kadhi nakhvi.
