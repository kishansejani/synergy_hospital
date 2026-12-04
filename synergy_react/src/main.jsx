import React from 'react'
import ReactDOM, { createRoot } from 'react-dom/client'
import App from './App.jsx'

// import './assets/css/test.css'
// import './index.css' 
// import 'https://fonts.googleapis.com/css?family=Poppins:300,400,500,600,700&amp;display=swap';
import './assets/libs/datatables.net-bs4/css/dataTables.bootstrap4.min.css';
import './assets/libs/datatables.net-buttons-bs4/css/buttons.bootstrap4.min.css';
import './assets/libs/datatables.net-responsive-bs4/css/responsive.bootstrap4.min.css'; 
import './assets/css/bootstrap.min.css';
import './assets/css/icons.min.css';
import './assets/css/app.min.css';
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.js'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { BrowserRouter } from 'react-router-dom'
import Routing from './components/Routing'
import './index.css'

function include(filePath) {
  const scriptTag = document.createElement("script");
  scriptTag.src = filePath;
  document.body.appendChild(scriptTag);
}

// include("/libs/jquery/jquery.min.js");
// include("/libs/bootstrap/js/bootstrap.bundle.min.js");
// include("/libs/metismenu/metisMenu.min.js");
// include("/libs/simplebar/simplebar.min.js");
// include("/libs/node-waves/waves.min.js"); 
// include("/libs/datatables.net/js/jquery.dataTables.min.js");
// include("/libs/datatables.net-bs4/js/dataTables.bootstrap4.min.js");
// include("/libs/datatables.net-buttons/js/dataTables.buttons.min.js");
// include("/libs/datatables.net-buttons-bs4/js/buttons.bootstrap4.min.js");
// include("/libs/jszip/jszip.min.js");
// include("/libs/pdfmake/build/pdfmake.min.js");
// include("/libs/pdfmake/build/vfs_fonts.js");
// include("/libs/datatables.net-buttons/js/buttons.html5.min.js");
// include("/libs/datatables.net-buttons/js/buttons.print.min.js");
// include("/libs/datatables.net-buttons/js/buttons.colVis.min.js");
// include("/libs/datatables.net-responsive/js/dataTables.responsive.min.js");
// include("/libs/datatables.net-responsive-bs4/js/responsive.bootstrap4.min.js");
// include("/js/pages/datatables.init.js");    
// include("/js/app.js");

createRoot(document.getElementById('root')).render(
  <Routing />
)


