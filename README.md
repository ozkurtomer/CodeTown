<div align="center">

# 🏙️ CodeTown

**Turn your C# codebase into a 3D city.**

Every class is a building. Taller means more lines, red means more complex methods.<br>
Spot the god classes and the scary code in seconds instead of hours.

[![CI](https://github.com/ozkurtomer/CodeTown/actions/workflows/ci.yml/badge.svg)](https://github.com/ozkurtomer/CodeTown/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/live%20demo-open-b77532)](https://ozkurtomer.github.io/CodeTown/)
[![Release](https://img.shields.io/github/v/release/ozkurtomer/CodeTown)](https://github.com/ozkurtomer/CodeTown/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![.NET 9](https://img.shields.io/badge/.NET-9-512BD4)](https://dotnet.microsoft.com/)

### [▶ Explore Newtonsoft.Json as a city in your browser](https://ozkurtomer.github.io/CodeTown/?city=newtonsoft-json)

![Newtonsoft.Json rendered as a 3D city by CodeTown](docs/assets/codetown-demo.gif)

[English](#english) · [Türkçe](#türkçe)

</div>

---

## English

CodeTown scans C# source with Roslyn and renders every class as a building in an interactive 3D city. Height shows the class's line count, color shows the complexity of its most complex method. Instead of only reading dense or complicated parts of a codebase, you can *see* where they are.

### Live demo

No install needed. The [live demo](https://ozkurtomer.github.io/CodeTown/) ships with cities for popular open-source .NET projects, regenerated on every push:

| [Newtonsoft.Json](https://ozkurtomer.github.io/CodeTown/?city=newtonsoft-json) | [Serilog](https://ozkurtomer.github.io/CodeTown/?city=serilog) | [Polly](https://ozkurtomer.github.io/CodeTown/?city=polly) |
|---|---|---|
| ![Newtonsoft.Json city](docs/assets/newtonsoft-json.png) | ![Serilog city](docs/assets/serilog.png) | ![Polly city](docs/assets/polly.png) |

Also available: [MediatR](https://ozkurtomer.github.io/CodeTown/?city=mediatr), [Dapper](https://ozkurtomer.github.io/CodeTown/?city=dapper) and [CodeTown itself](https://ozkurtomer.github.io/CodeTown/?city=codetown).

### See your own code in 30 seconds

1. Download the binary for your OS from the [latest release](https://github.com/ozkurtomer/CodeTown/releases/latest) (Windows, Linux, macOS Intel and Apple Silicon). It is self-contained, so no .NET install is needed.
2. Scan your project:
   ```bash
   ./codetown path/to/YourProject city.json
   ```
3. Open the [live demo](https://ozkurtomer.github.io/CodeTown/), click **Load city.json** and pick the file. Your code never leaves your machine: the file is read in the browser.

The release zip also contains the web viewer in `web/`. To view offline, copy `city.json` into `web/` and serve the folder, for example with `python3 -m http.server -d web`.

### Features

- Scan a single C# file or a whole folder (`bin`, `obj`, `.git` and `node_modules` are skipped)
- Extract class name, line count, method count and highest method complexity
- Rotate, zoom and click buildings to inspect a class's metrics and source path
- The five largest classes are labelled as landmarks, hover any building to see its name
- Load any `city.json` straight into the browser
- English and Turkish interface (toggle in the header, or `?lang=tr`)

### Reading the city

| Element | Meaning |
|---|---|
| Height | Line count of the class (square-root scale, so huge classes still fit) |
| 🟢 Green | Highest method complexity 1–5 (low) |
| 🟡 Yellow | 6–10 (medium) |
| 🔴 Red | 11 and above (high) |
| ⚪ Grey | No measurable methods |

Complexity starts at 1 and increases with decision points such as `if`, loops, `catch`, conditional expressions, switch branches, and operators like `&&`, `||` and `??`. It is an approximate metric and not a measure of overall code quality on its own.

### Build from source

**Requirements:** [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0) and [Node.js](https://nodejs.org/) 20+

```bash
# 1. Scan a project into the web app's data file
dotnet run --project src/CodeTown.Cli/CodeTown.Cli.csproj -- path/to/YourProject web/public/city.json

# 2. Start the viewer
cd web
npm ci
npm run dev
```

Open the local address shown in the terminal.

### Project structure

```
CodeTown/
├── src/CodeTown.Cli/   # Roslyn-based analyzer that produces city.json
├── web/                # React + TypeScript + Three.js viewer
├── scripts/            # Demo city generation and screenshot capture
└── CodeTown.sln
```

### Tech stack

- **Analysis:** C#, .NET 9, Roslyn
- **Front end:** React, TypeScript, Vite
- **3D:** Three.js, React Three Fiber, Drei

### Contributing

Ideas, bug reports and pull requests are welcome. For larger changes, please open an issue first. If CodeTown helped you find a monster class, a ⭐ helps others find the project.

### License

[MIT](LICENSE)

---

## Türkçe

CodeTown, C# kaynak kodunu Roslyn ile tarar ve her sınıfı etkileşimli bir 3D şehirde bir binaya dönüştürür. Yükseklik sınıfın satır sayısını, renk ise en karmaşık metodunun karmaşıklığını gösterir. Kod tabanındaki yoğun ve karmaşık bölgeleri yalnızca okumak yerine görerek bulabilirsin.

### Canlı demo

Kurulum gerekmez. [Canlı demoda](https://ozkurtomer.github.io/CodeTown/) [Newtonsoft.Json](https://ozkurtomer.github.io/CodeTown/?city=newtonsoft-json), [Serilog](https://ozkurtomer.github.io/CodeTown/?city=serilog), [Polly](https://ozkurtomer.github.io/CodeTown/?city=polly), [MediatR](https://ozkurtomer.github.io/CodeTown/?city=mediatr), [Dapper](https://ozkurtomer.github.io/CodeTown/?city=dapper) ve [CodeTown'un kendisi](https://ozkurtomer.github.io/CodeTown/?city=codetown) hazır.

### 30 saniyede kendi kodunu gör

1. [Son sürümden](https://github.com/ozkurtomer/CodeTown/releases/latest) işletim sistemine uygun dosyayı indir (Windows, Linux, macOS Intel ve Apple Silicon). .NET kurulumu gerekmez.
2. Projeni tara:
   ```bash
   ./codetown proje/klasorun city.json
   ```
3. [Canlı demoyu Türkçe](https://ozkurtomer.github.io/CodeTown/?lang=tr) aç, **city.json yükle** düğmesiyle dosyayı seç. Kodun bilgisayarından çıkmaz, dosya tarayıcıda okunur.

### Şehir nasıl okunur?

| Öğe | Anlamı |
|---|---|
| Yükseklik | Sınıfın satır sayısı (karekök ölçekli) |
| 🟢 Yeşil | En yüksek metot karmaşıklığı 1–5 (düşük) |
| 🟡 Sarı | 6–10 (orta) |
| 🔴 Kırmızı | 11 ve üzeri (yüksek) |
| ⚪ Gri | Ölçülebilir metot yok |

Karmaşıklık 1 başlangıç değeriyle hesaplanır ve `if`, döngüler, `catch`, koşullu ifadeler, switch dalları ile `&&`, `||`, `??` gibi operatörlerle artar. Bu yaklaşık bir ölçümdür; tek başına kod kalitesinin göstergesi değildir.

### Kaynaktan derleme

**Gereksinimler:** [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0) ve [Node.js](https://nodejs.org/) 20+

```bash
dotnet run --project src/CodeTown.Cli/CodeTown.Cli.csproj -- proje/klasorun web/public/city.json
cd web
npm ci
npm run dev
```

### Katkı

Fikir, hata bildirimi ve pull request'lere açığım. Büyük bir değişiklikten önce lütfen bir issue aç. CodeTown işine yaradıysa bir ⭐ projenin başkalarına ulaşmasına yardım eder.

### Lisans

[MIT](LICENSE)
