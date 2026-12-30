# Playwright ile e-ticaret test otomasyonu

[English](README.md)

Test otomasyonu pratiği için hazırlanmış açık demo mağaza [Swag Labs](https://www.saucedemo.com) için uçtan uca testler. **Playwright** ve **TypeScript** ile yazıldı. GitHub Actions, her yüklemede testleri Chromium, Firefox ve WebKit'te çalıştırır.

## Neler test ediliyor?

| Alan | Dosya | Örnekler |
|---|---|---|
| Giriş ve oturum | `tests/login.spec.ts` | geçerli giriş, 5 reddedilen giriş, korumalı sayfalar, çıkış |
| Ürün listesi | `tests/inventory.spec.ts` | ad ve fiyatlar, 4 sıralama, ürün detayı |
| Sepet | `tests/cart.spec.ts` | ekleme, çıkarma, sayfa yenilenince sepetin korunması |
| Ödeme | `tests/checkout.spec.ts` | tam sipariş, ara toplam, vergi ve toplam, zorunlu alanlar |
| Bilinen hatalar | `tests/known-defects.spec.ts` | mağazanın test olarak belgelenmiş 3 hatası |

Toplam 29 test var ve her biri 3 tarayıcıda çalışır.

## Bilgisayarında çalıştırma

Önce [Node.js](https://nodejs.org) (20 veya üstü) kurulu olmalı. Sonra proje klasöründe sırayla:

```bash
npm ci
npx playwright install
npm test
```

Testleri adım adım izlemek için:

```bash
npm run test:ui
```

Son çalışmanın raporunu açmak için:

```bash
npm run report
```

## Klasörler

```text
tests/      test senaryoları
pages/      sayfa nesneleri: her sayfanın elemanları ve işlemleri
fixtures/   testlere sayfa nesnelerini ve giriş yapmış kullanıcıyı verir
data/       kullanıcılar, ürünler ve müşteri bilgileri
```

## Selenium bilenler için

| Selenium + TestNG (Java) | Bu projede |
|---|---|
| `driver.findElement(By...)` | `page.getByTestId(...)`, `page.getByRole(...)` |
| `WebDriverWait` | gerekmez, Playwright kendisi bekler |
| `@BeforeMethod` | `test.beforeEach` ve `fixtures/test.ts` |
| `@DataProvider` | bir diziyi dönen `for` döngüsü (`login.spec.ts`) |
| `Assert.assertEquals` | `expect(...).toHaveText(...)` |
| `testng.xml` | `playwright.config.ts` |
