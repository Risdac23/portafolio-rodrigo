#!/bin/sh
# Genera un certificado SSL autofirmado para https://localhost (solo para pruebas locales).
mkdir -p certs
openssl req -x509 -newkey rsa:2048 -nodes -days 365 \
  -keyout certs/key.pem -out certs/cert.pem \
  -subj "/CN=localhost" \
  -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
echo "Certificado creado en certs/ (key.pem y cert.pem)"
