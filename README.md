# RespiraVet

## Simple Folder Structure (No `assets` Subfolders)
```Tree
RespiraVet-main/
├── config/
│   └── db.js
├── data/
│   └── organs.json
├── node_modules/                 # Installed dependencies (collapsed)
├── public/
│   ├── css/
│   │   ├── animations.css
│   │   ├── intro.css
│   │   ├── orbit-ring.css
│   │   ├── organ-detail.css
│   │   ├── reset.css
│   │   ├── responsive.css
│   │   └── theme.css
│   ├── images/
│   │   ├── Nasal cavity/
│   │   │   ├── case 1 Nasal Amyloidosis.jpg
│   │   │   ├── case 2 Fibrinous Rhinitis..jpg
│   │   │   ├── case 3 Granulomatous Rhinitis.jpg
│   │   │   ├── case 4 Purulent Suppurative  Rhinitis.jpg
│   │   │   └── case 5 Nasal Squamous Cell Carcinoma.jpg
│   │   ├── Nasal septum/
│   │   │   ├── case 1 nasal granuloma.jpg
│   │   │   └── case 2 nasal myiasis.jpg
│   │   ├── Nasal turbinates/
│   │   │   ├── case 1.1.jpg
│   │   │   └── case 1.jpg
│   │   ├── Paranasal Sinuses/
│   │   │   ├── case 1 Equine Paranasal Sinusitis.jpg
│   │   │   ├── case 2 infectious sinustisis.jpg
│   │   │   └── case 3 Frontal Sinusitis After Dehorning.jpg
│   │   ├── epiglottis/
│   │   │   └── Epiglottic Entrapment.jpg
│   │   ├── guttural pouches/
│   │   │   ├── case 1 Guttural Pouch Empyema.jpg
│   │   │   ├── case 2 Guttural Pouch Mycosis.png
│   │   │   └── case 3 .Guttural Pouch Tympany.png
│   │   ├── larynx/
│   │   │   ├── case 1 Infectious Laryngotracheitis.jpg
│   │   │   ├── case 2 Diphtheritic Fowl Pox.jpg
│   │   │   ├── case 3 Velogenic Newcastle Disease.jpg
│   │   │   ├── case 4 Necrotic Laryngitis Calf Diphtheria.jpg
│   │   │   ├── case 5 Canine Infectious Laryngotracheitis Kennel Cough.jpg
│   │   │   ├── case 6 Necrotic Laryngitis.jpg
│   │   │   └── case 7 Laryngeal Besnoitiosis.jpg
│   │   ├── nostrolis/
│   │   │   ├── Case 4 nasal septal fracture.jpg
│   │   │   ├── case 1 PAR.jpg
│   │   │   ├── case 2 continous ecthyma.jpg
│   │   │   ├── case 3 FMD.jpg
│   │   │   ├── case 5 glanders nasal form.jpg
│   │   │   ├── case 6 Rhinosporidiosis.jpg
│   │   │   └── case 7 Uremic Irritant Nasal Septal Necrosis.jpg
│   │   ├── pharynx/
│   │   │   ├── case 1 Pharyngeal actinobacillosis.jpg
│   │   │   ├── case 2 Pharyngeal or oropharyngeal candidiasis.jpg
│   │   │   ├── case 3 Pharyngitis.jpg
│   │   │   └── case 4 Cleft Palate.jpg
│   │   ├── soft palate/
│   │   │   ├── case 1 necroctic palatitis.jpg
│   │   │   ├── case 2 Ulcerative Palatitis.jpg
│   │   │   └── case 3 Cleft Soft Palate.jpg
│   │   ├── trachea/
│   │   │   ├── case 1 Tracheitis.jpg
│   │   │   ├── case 2 Tracheomalacia.jpg
│   │   │   ├── case 3 Tracheal Stenosis in Animals.jpg
│   │   │   ├── case 4 Tracheal Hypoplasia.jpg
│   │   │   └── case 5 Tracheal Tumors.jpg
│   │   ├── Veterinary_Respiratory.png
│   │   ├── epiglottis.jpg
│   │   ├── guluturalpouches.jpg
│   │   ├── larynx.jpg
│   │   ├── main-logo.jpg
│   │   ├── main-logo.png
│   │   ├── main.png
│   │   ├── nasalcavity.jpg
│   │   ├── nasalseptum.jpg
│   │   ├── nasalturbinates.jpg
│   │   ├── nostrils.jpg
│   │   ├── paransalsinsuses.jpg
│   │   ├── pharynx.jpg
│   │   ├── respiVet.png
│   │   ├── softpalate.jpg
│   │   ├── trachea.jpg
│   │   ├── uni-logo.jpg
│   │   └── uni-logo.png
│   ├── js/
│   │   ├── api-client.js
│   │   ├── intro.js
│   │   ├── orbit-ring.js
│   │   └── organ-detail.js
│   ├── index.html
│   ├── introPage.html
│   └── organ.html
├── README.md
├── package-lock.json
├── package.json
└── server.js
```
## How to run locally
1. Open a terminal inside `RespiraVet`:
   you must have node.js downloaded .. if you don't have then go to official website of node.js and download it `[https://](https://nodejs.org/en/download)`
   then once you have node.js 
   ```bash
   npm install
   npm i express
   npm i mongodb
   ```
   all dependencies are installed then we run the server locally 
   ```bash
   node .\server.js
   ```
2. Visit `http://localhost:3000/` in your browser.
3. Or the easiest way to visit our online website by that link `https://respira-vet.vercel.app` in your browser.
