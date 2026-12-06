<?php
// Copy outside public_html as kireina-contact.php. Restrict its permissions.
return [
    'origins' => ['https://www.kireinaspa.co.nz', 'https://kireinaspa.co.nz'],
    'from' => 'website@kireinaspa.co.nz', // Replace with an approved web-server sender.
    'to' => 'info@kireinaspa.co.nz',
    'rate_secret' => '', // Set to a randomly generated value of at least 32 bytes.
];
