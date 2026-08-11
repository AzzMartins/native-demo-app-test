# Automação Mobile — native-demo-app

Projeto de automação de testes mobile para o aplicativo [WebdriverIO native-demo-app](https://github.com/webdriverio/native-demo-app) (v2.2.0), desenvolvido como entrega do desafio de automação.

## Visão geral

| Tecnologia | Uso |
|------------|-----|
| JavaScript | Linguagem dos testes |
| WebdriverIO 9 | Framework de automação |
| Appium 3 | Driver mobile (Android/iOS) |
| Mocha | Gerenciador de testes |
| Allure Report | Relatórios com screenshots e logs |
| BrowserStack | Execução em dispositivos reais (CI) |
| GitLab CI/CD | Pipeline automatizado |

### Estrutura do projeto

```
├── config/              # Configurações WDIO (Android, iOS, BrowserStack)
├── specs/               # Cenários de teste
├── pageobjects/         # Page Objects (telas e componentes)
├── data/                # Dados parametrizados (JSON)
├── helpers/             # Utilitários (Allure, data loader, WebView, loadEnv)
├── scripts/             # Script de download dos apps
├── apps/                # APK/ZIP do native-demo-app (gerado localmente)
├── allure-results/      # Resultados brutos do Allure
└── allure-report/       # Relatório HTML gerado
```

## Pré-requisitos

- **Node.js** 18 ou superior
- **Java JDK** 11+ (requerido pelo Appium)
- **Android SDK** + emulador configurado (testes Android locais)
- **Xcode** + simulador iOS (testes iOS locais — apenas macOS)
- **Appium** (instalado via dependências do projeto)
- Conta **BrowserStack** (execução em cloud e CI)

## Setup

### 1. Instalar dependências

```bash
npm install
```

### 2. Baixar o aplicativo de teste

```bash
npm run download:apps
```

Isso baixa para `./apps/`:
- `android.wdio.native.app.v2.2.0.apk`
- `ios.simulator.wdio.native.app.v2.2.0.zip`

### 3. Configurar variáveis de ambiente

Copie o template e ajuste conforme seu ambiente:

```bash
copy .env.example .env
```

Variáveis principais no `.env`:

| Variável | Uso |
|----------|-----|
| `ANDROID_DEVICE_NAME` | Device/emulador Android local |
| `ANDROID_PLATFORM_VERSION` | Versão do Android |
| `IOS_DEVICE_NAME` | Simulador iOS (macOS) |
| `IOS_PLATFORM_VERSION` | Versão do iOS |
| `BROWSERSTACK_*` | Credenciais e app IDs para cloud |

O arquivo `.env` não é versionado. No GitLab CI, use **Settings → CI/CD → Variables**.

### 4. Configurar emulador/simulador local

**Android:** crie um AVD no Android Studio. Os valores padrão estão em `.env.example`.

**Windows:** se `ANDROID_HOME` ou `JAVA_HOME` não estiverem no sistema, `npm run test:android` configura o ambiente automaticamente (SDK em `%LOCALAPPDATA%\Android\Sdk`, Java do Android Studio):

```powershell
# Todos os testes
npm run test:android

# Um spec específico
npm run test:android -- --spec specs/login.spec.js
```

**iOS (macOS):** ajuste `IOS_DEVICE_NAME` e `IOS_PLATFORM_VERSION` no `.env`.

### 5. Configurar BrowserStack

1. Crie uma conta em [browserstack.com](https://www.browserstack.com/)
2. Faça upload dos apps e obtenha os `app_url`:

```bash
curl -u "BROWSERSTACK_USERNAME:BROWSERSTACK_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@apps/android.wdio.native.app.v2.2.0.apk"

curl -u "BROWSERSTACK_USERNAME:BROWSERSTACK_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@apps/ios.simulator.wdio.native.app.v2.2.0.zip"
```

3. Preencha as variáveis `BROWSERSTACK_*` no `.env` (local) ou nas Variables do GitLab (CI).

## Execução dos testes

```bash
# Android local (emulador deve estar rodando)
npm run test:android

# iOS local (macOS + simulador)
npm run test:ios

# BrowserStack (Android por padrão)
npm run test:browserstack

# BrowserStack iOS
set PLATFORM=ios && npm run test:browserstack
```

## Relatórios Allure

Após executar os testes:

```bash
npm run allure:generate
npm run allure:open
```

O relatório inclui:
- Resumo dos testes executados (passed/failed/skipped)
- Screenshots automáticos em falhas
- Logs de erro anexados aos testes
- Informações do ambiente (`environment.properties`)

### Como visualizar o relatório (avaliador)

Os relatórios **não são versionados** no Git (`allure-results/` e `allure-report/` estão no `.gitignore`).

**Opção A — GitLab CI (recomendado)**

1. Acesse o pipeline do projeto no GitLab.
2. Abra o job **`allure:report`** (stage `report`).
3. Baixe o artifact **`allure-report/`**.
4. Abra `allure-report/index.html` no navegador.

> Requer variáveis BrowserStack configuradas no GitLab para o pipeline concluir com sucesso.

**Opção B — Execução local**

```bash
npm install
npm run download:apps
# Emulador Android rodando
npm run test:android
npm run allure:generate
npm run allure:open
```

Última execução local documentada: **17 testes Android**, 7 specs, 100% passed.

## CI/CD — GitLab

O pipeline [`.gitlab-ci.yml`](.gitlab-ci.yml) executa automaticamente em **push** e **merge requests**:

| Stage | Job | Descrição |
|-------|-----|-----------|
| install | `install` | `npm ci` + download dos apps |
| test | `test:browserstack:android` | Testes no BrowserStack (Android) |
| test | `test:browserstack:ios` | Testes no BrowserStack (iOS) |
| report | `allure:report` | Gera relatório Allure consolidado |

### Variáveis CI/CD (GitLab → Settings → CI/CD → Variables)

| Variável | Descrição |
|----------|-----------|
| `BROWSERSTACK_USERNAME` | Usuário BrowserStack |
| `BROWSERSTACK_ACCESS_KEY` | Access key BrowserStack |
| `BROWSERSTACK_APP_ID_ANDROID` | App URL Android (`bs://...`) |
| `BROWSERSTACK_APP_ID_IOS` | App URL iOS (`bs://...`) |

Artifacts gerados: `allure-report/`, `allure-results/`, `screenshots/`, `logs/` (30 dias).

## Cenários de teste (17)

| # | Arquivo | Cenário | Módulo |
|---|---------|---------|--------|
| 1 | `login.spec.js` | Login com credenciais válidas | Login |
| 2 | `login_invalid.spec.js` | Login com campos vazios | Login |
| 3 | `login_invalid.spec.js` | Login com email inválido | Login |
| 4 | `login_invalid.spec.js` | Login com senha curta | Login |
| 5 | `signup.spec.js` | Cadastro com dados válidos | Sign up |
| 6 | `signup_invalid.spec.js` | Cadastro com email inválido | Sign up |
| 7 | `signup_invalid.spec.js` | Cadastro com senha curta | Sign up |
| 8 | `signup_invalid.spec.js` | Cadastro com senhas diferentes | Sign up |
| 9 | `navigation.spec.js` | Navegar para WebView e validar carregamento | WebView |
| 10 | `navigation.spec.js` | Navegar para Forms | Forms |
| 11 | `navigation.spec.js` | Navegar para Swipe | Swipe |
| 12 | `forms.spec.js` | Preencher input e validar texto | Forms |
| 13 | `forms.spec.js` | Alternar switch e selecionar dropdown | Forms |
| 14 | `forms.spec.js` | Botão ativo abre alerta | Forms |
| 15 | `forms_invalid.spec.js` | Switch desligado no estado inicial | Forms |
| 16 | `forms_invalid.spec.js` | Input vazio não exibe texto digitado | Forms |
| 17 | `forms_invalid.spec.js` | Botão inativo não abre alerta | Forms |

Dados parametrizados em [`data/`](data/) (`login.json`, `login_invalido.json`, `signup.json`, `signup_invalido.json`, `forms_invalido.json`).

## Page Objects

| Tela / Componente | Arquivo |
|-------------------|---------|
| Base (wait, scroll) | `pageobjects/BasePage.js` |
| Home | `pageobjects/Home.page.js` |
| Login / Sign Up | `pageobjects/Login.page.js` |
| Forms | `pageobjects/Forms.page.js` |
| Swipe | `pageobjects/Swipe.page.js` |
| WebView | `pageobjects/WebView.page.js` |
| Tab Bar (navegação) | `pageobjects/components/TabBar.js` |
| Alertas nativos | `pageobjects/components/NativeAlert.js` |
| Picker (dropdown) | `pageobjects/components/Picker.js` |

## Investigação de falhas

**Teclado iOS não fecha:** o projeto clica fora do campo em vez de usar `hideKeyboard()`, pois o XCTest apresenta limitações conhecidas.

**Device name incorreto:** ajuste `ANDROID_DEVICE_NAME` / `IOS_DEVICE_NAME` para corresponder ao emulador/simulador local (`adb devices` ou `xcrun simctl list`).

**App não encontrado:** execute `npm run download:apps` antes dos testes.

**WebView no iOS:** a validação usa presença do elemento WebView; no Android também valida carregamento completo do site.

**BrowserStack — sessão não inicia:** verifique credenciais, `app_url` válido e limite de paralelismo da conta.

## Referências

- [native-demo-app](https://github.com/webdriverio/native-demo-app)
- [appium-boilerplate](https://github.com/webdriverio/appium-boilerplate)
- [WebdriverIO Docs](https://webdriver.io/)
- [Allure Report](https://docs.qameta.io/allure/)
