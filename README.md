# BenXeRe

Configure these environment variables before starting the Spring Boot backend.

| Variable | Purpose |
| --- | --- |
| `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` | MySQL connection |
| `JWT_SIGNING_KEY` | JWT signing key of at least 64 bytes |
| `APP_ADMIN_PASSWORD` | Initial password for `admin@gmail.com` if the account does not exist |
| `QR_SIGNING_KEY` | Signing key for QR codes |
| `PAYMENT_VNPAY_HASHSECRET` | VNPay hash secret when using VNPay |

Start the backend from `benxere-backend` with `mvnw.cmd spring-boot:run` on Windows.
New employee accounts require an initial password entered in the employee form.
Existing accounts keep their stored hashes. Seed accounts cannot sign in with the former shared password.
