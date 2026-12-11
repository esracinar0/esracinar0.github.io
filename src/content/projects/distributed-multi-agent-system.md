---
slugs: { en: distributed-multi-agent-system, tr: dagitik-coklu-ajan-sistemi }
status: ongoing
categories: [ai-llm-systems, software-development]
technologies: [Python, SQLite, SQL, Ollama, Qwen2.5-Coder 7B, pytest, Git, Linux, Trello]
featured: true
featuredOrder: 4
displayOrder: 4
caseStudyEnabled: true
repositoryLinks:
  - https://github.com/TurgayBU/CM6453-Distributed-Agent-Project
cardCover:
  src: ../../assets/projects/editorial-covers/distributed-multi-agent-system.webp
  kind: illustration
  alt:
    en: Illustrated dashboard showing agents and activity summaries.
    tr: Ajanları ve etkinlik özetlerini gösteren temsili panel.
content:
  en:
    title: LLM-Powered Distributed Multi-Agent System
    summary: An ongoing academic team project exploring how specialized agents can coordinate software development tasks.
    type: Academic team project
    role: Database Agent Developer
    objective: Design a system in which specialized agents coordinate requirements, development, testing and integration tasks across machines.
    contributions:
      - Designed the relational SQLite data layer for storing agent capabilities and supporting task routing.
      - Implemented SQL and schema generation from natural language with a local language model. Checked generated SQL for syntax, safety and executability.
      - Worked on detecting and resolving conflicts between agents, and contributed to automated tests, code review and integration.
    implemented:
      - The Database Agent supports SQLite data management, SQL generation and validation, and conflict handling.
    documentedResults:
      - The project portfolio reports 490 passing and 6 skipped tests for the overall team test suite.
    limitations:
      - Multi-machine operation remains a project objective. The available record does not establish the current integration status or explain the skipped tests.
  tr:
    title: LLM Tabanlı Dağıtık Çoklu Ajan Sistemi
    summary: Uzmanlaşmış ajanların yazılım geliştirme görevlerini nasıl koordine edebileceğini araştıran, devam eden akademik ekip projesi.
    type: Akademik ekip projesi
    role: Veritabanı ajanı geliştiricisi
    objective: Uzmanlaşmış ajanların gereksinim, geliştirme, test ve entegrasyon görevlerini farklı makineler arasında koordine edebildiği bir sistem tasarlamak.
    contributions:
      - Ajan yetkinliklerini saklayan ve görev yönlendirmeyi destekleyen ilişkisel SQLite veri katmanını tasarladım.
      - Yerel dil modeliyle doğal dilden SQL ve şema üretimini geliştirdim. Üretilen SQL’i sözdizimi, güvenlik ve çalıştırılabilirlik açısından kontrol ettim.
      - Ajanlar arası çakışma tespiti ve çözümü üzerinde çalıştım. Otomatik testlere, kod incelemesine ve entegrasyona katkı sağladım.
    implemented:
      - Veritabanı ajanı SQLite veri yönetimini, SQL üretimi ve doğrulamayı ve çakışma çözümünü destekliyor.
    documentedResults:
      - Proje portföyü, ekibin tüm proje testlerinde 490 testin geçtiğini ve 6 testin atlandığını bildiriyor.
    limitations:
      - Farklı makinelerde çalışma proje hedefi olarak sürüyor. Mevcut kayıt, entegrasyonun güncel durumunu ve atlanan testlerin nedenlerini belirtmiyor.
---
