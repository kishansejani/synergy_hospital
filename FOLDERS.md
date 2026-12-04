# Kayu folder kya vapray chhe

Aa report code ane local API check kari ne banyo chhe.

## Tunk ma

| Folder | Size | Kon vapare | Images kyathi aave | Rakhvu? |
|---|---|---|---|---|
| `assets/` | 7045 files, 1416 MB | Website (API dwara) | Admin panel thi upload | Haa |
| `admin_panel/assets/` | 408 files, 60 MB | Admin panel, ane website (blogs, event/video gallery) | Design files + amuk uploads | Haa |
| `synergy_react/src/assets/` | 1060 files, 480 MB | React build | Developer e code ma mukeli | Haa |
| `synergy_react/public/src/assets/` | 45 files, 2 MB | React (`"/src/assets/..."` lakhela path) | Developer e mukeli copy | Haa (juni aakhi copy `_backup_original/public_src_assets_full/` ma) |

## 1. `synergy_react/src/assets/` (code ma `import` thi)

Vapray chhe: 184 files, 208 MB (kul 1060 files, 480 MB).
Build vakhte aa files `dist/assets/` ma jay chhe.

| Sub-folder | Files | MB | Kai component vapare chhe |
|---|---|---|---|
| `Synergy Doctors` | 27 | 152 | Cardiologys.jsx, DoctorDetails.jsx, DrDetails.jsx |
| `backgrounds` | 4 | 23 | BannerSliders.jsx |
| `css` | 20 | 1 | ContactUs.jsx, custom.css, main.jsx |
| `fonts` | 33 | 8 | icons.min.css |
| `images` | 97 | 25 | About.jsx, AboutUs.jsx, Academics.jsx, AdmissionProcess.jsx, Appointment.jsx, AppointmentForm.jsx +44 |
| `libs` | 3 | 0 | main.jsx |

## 2. `synergy_react/public/src/assets/` (code ma lakhela path thi)

Vapray chhe: 45 files, 2 MB. Folder ma have fakt aa files chhe.
Build vakhte aakhu folder `dist/src/assets/` ma copy thay chhe.

| Sub-folder | Files | MB | Kai component vapare chhe |
|---|---|---|---|
| `(sidhi files)` | 1 | 1 | Header.jsx |
| `brand` | 40 | 1 | Brand.jsx |
| `images` | 3 | 1 | Header.jsx, StarSynergy.jsx |
| `resources` | 1 | 0 | Faq.jsx |

## 3. Admin panel thi upload thati images (API thi website par)

| Folder | Files (API ma) | Disk par nathi | Website ma kya dekhay |
|---|---|---|---|
| `admin_panel/assets/images/blogs/` | 20 | 4 | Blog.jsx, Blogs.jsx |
| `admin_panel/assets/images/eventgallery/` | 31 | 0 | Equipments.jsx, EventGallery.jsx |
| `admin_panel/assets/images/videogallery/` | 20 | 0 | DoctorDetailsk.jsx, VideoGallery.jsx |
| `assets/docs/` | 91 | 0 | BMWReport.jsx, QualityIndicators.jsx, StarSynergy.jsx |
| `assets/images/awards/` | 10 | 0 | Awards.jsx |
| `assets/images/certificate/` | 5 | 0 | Certificates.jsx |
| `assets/images/doctors/` | 42 | 0 | Appointment.jsx, AppointmentForm.jsx, Doctor.jsx, Header.jsx +1 |
| `assets/images/imagegallery/` | 26 | 0 | Gallery.jsx |
| `assets/images/news-event/` | 1 | 0 | NewsEvents.jsx |
| `assets/images/package/` | 23 | 0 | Header.jsx, HealthPackages.jsx, Healthcheckup.jsx, ManagementTeam.jsx |
| `assets/images/peripheral/` | 15 | 0 | PeripheralOPDs.jsx |
| `assets/images/press-release/` | 1 | 0 | PressRelease.jsx |
| `assets/images/slider/` | 5 | 0 | BannerSlider.jsx |
| `assets/images/testimonials/` | 15 | 0 | PatientTestimonial.jsx, VideoTestimonial.jsx |
| `assets/images/tpa/` | 21 | 0 | Tpa.jsx |

Code ma sidha `/assets/...` link: 1 (/assets/docs/b77cd737a54b2871969b5093f8b54d03.pdf).

API je check na thai: `/admin_panel/index.php/api/specialities`.

## 4. Admin panel ni potani files

`admin_panel/assets/` ma `css`, `js`, `libs`, `font` ane `images` chhe. E admin panel ni design chhe.
Upload paths `admin_panel/application/helpers/` ane `config/` ni `*_PATH` lines ma lakhela chhe.

## Dhyan rakhvu

- "Vapray chhe" ni ganatri code ma lakhela naam par thi chhe. Code ma naam jodi ne banta path,
  database na lakhan (blog, page content) ma mukeli links ane baharthi sidhi links aama kadach na aave.
  Etle ahi na hoy e file ne pan sidhi delete na karo.
- Resume (`assets/uploads/resume/`) jevi files API ma nathi aavti pan admin panel vapare chhe.
- `synergy_react/index.html` favicon mate `src/assets/logo.png` vapare chhe. E upar ni table ni ganatri
  ma nathi, pan joiye chhe.
- `Team.jsx` ma `/src/assets/Synergy Doctors/` ni 27 images lakheli chhe, pan `Team.jsx` ne koi file
  import karti nathi, etle e ganatri ma nathi lidhi.
