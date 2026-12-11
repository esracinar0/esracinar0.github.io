---
slugs: { en: inkscan, tr: inkscan }
status: completed
categories: [ai-llm-systems, software-development]
technologies: [Flutter, Dart, Python, Flask, Tesseract OCR, Flutter TTS, HTTP]
featured: false
displayOrder: 8
caseStudyEnabled: true
cardCover:
  src: ../../assets/projects/editorial-covers/inkscan.webp
  kind: illustration
  alt:
    en: Illustrated phone interface showing handwriting and an OCR text example.
    tr: El yazısı ve OCR metni örneği gösteren temsili telefon arayüzü.
cover:
  src: ../../assets/projects/inkscan-ocr-result.webp
  kind: screenshot
  alt:
    en: InkScan result screen showing a handwritten sample and its recognized text.
    tr: El yazısı örneğini ve tanınan metni gösteren InkScan sonuç ekranı.
content:
  en:
    title: InkScan
    summary: A mobile team project that extracts text from gallery images and reads the recognized text aloud.
    type: Academic team project
    role: Team lead
    objective: Turn text in a gallery image into digital text that a mobile user can read or listen to.
    contributions:
      - Coordinated the project team.
    implemented:
      - The Flutter client sends a selected gallery image to a Flask service using HTTP POST.
      - The service preprocesses the image, extracts text with Tesseract and returns it to the app. Flutter TTS reads the result aloud.
    documentedResults:
      - The team delivered a working gallery-to-text-to-speech flow.
    limitations:
      - Handwriting recognition depends on image quality and handwriting style. The project did not report a measured accuracy rate.
    planned:
      - Explore real-time camera recognition and models trained for different handwriting styles.
  tr:
    title: InkScan
    summary: Galeriden seçilen görsellerden metin çıkaran ve tanınan metni sesli okuyan mobil ekip projesi.
    type: Akademik ekip projesi
    role: Ekip lideri
    objective: Galeriden seçilen görseldeki yazıyı mobil kullanıcının okuyabileceği veya dinleyebileceği dijital metne dönüştürmek.
    contributions:
      - Proje ekibinin koordinasyonunu yürüttüm.
    implemented:
      - Flutter istemcisi galeriden seçilen görseli HTTP POST ile Flask hizmetine gönderiyor.
      - Hizmet görseli ön işlemden geçiriyor, Tesseract ile metni çıkarıyor ve uygulamaya döndürüyor. Flutter TTS sonucu sesli okuyor.
    documentedResults:
      - Ekip galeriden görsel seçme, metin çıkarma ve sesli okuma akışını tamamladı.
    limitations:
      - El yazısı tanıma, görüntü kalitesi ve yazı biçimine bağlı. Projede ölçülmüş doğruluk oranı bildirilmedi.
    planned:
      - Kameradan gerçek zamanlı tanıma ve farklı el yazısı biçimlerine yönelik model eğitimi değerlendirilmek üzere bırakıldı.
---
