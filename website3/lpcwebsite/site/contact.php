<?php
/* London Pentecostal Church — contact form handler.
   Works on Hostinger's standard PHP hosting (uses PHP mail()).
   Messages are sent to the church office address below. */

$to = "office@londonpentecostalchurch.org";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contact.html");
    exit;
}

/* Honeypot: real visitors never fill the hidden "website" field. */
if (!empty($_POST["website"])) {
    header("Location: contact.html?sent=1"); // pretend success to bots
    exit;
}

$name    = trim(strip_tags($_POST["name"] ?? ""));
$email   = trim($_POST["email"] ?? "");
$subject = trim(strip_tags($_POST["subject"] ?? "Website message"));
$message = trim(strip_tags($_POST["message"] ?? ""));

if ($name === "" || $message === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header("Location: contact.html?sent=0");
    exit;
}

/* Keep lengths sane */
$name    = mb_substr($name, 0, 200);
$subject = mb_substr($subject, 0, 200);
$message = mb_substr($message, 0, 5000);

$body = "New message from the LPC website contact form\n"
      . "---------------------------------------------\n"
      . "Name:    $name\n"
      . "Email:   $email\n"
      . "Subject: $subject\n\n"
      . $message . "\n";

$headers = "From: LPC Website <no-reply@" . ($_SERVER["SERVER_NAME"] ?? "londonpentecostalchurch.org") . ">\r\n"
         . "Reply-To: " . str_replace(["\r", "\n"], "", $email) . "\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

@mail($to, "[LPC website] " . $subject, $body, $headers);

header("Location: contact.html?sent=1");
exit;
