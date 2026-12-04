<?php
// React production build serve kare chhe (npm run build pachi)
$index = __DIR__ . '/synergy_react/dist-local/index.html';
if (is_file($index)) {
    readfile($index);
} else {
    echo 'React build nathi. synergy_react ma "npm run build:local" chalavo.';
}
