---
slugs: { en: network-intrusion-detection, tr: ag-saldirisi-tespiti }
status: completed
categories: [data-science-ml]
technologies: [Python, Pandas, NumPy, scikit-learn, XGBoost]
featured: true
featuredOrder: 2
displayOrder: 2
caseStudyEnabled: true
cardCover:
  src: ../../assets/projects/editorial-covers/network-intrusion-detection.webp
  kind: illustration
  alt:
    en: Illustrated network intrusion detection dashboard with model comparison charts.
    tr: Model karşılaştırma grafikleri içeren temsili ağ saldırısı tespit paneli.
content:
  en:
    title: Network Intrusion Detection
    summary: Academic project comparing machine learning models for classifying normal and malicious traffic in CIC-IDS2017.
    type: Academic machine learning project
    objective: Classify network traffic in CIC-IDS2017 as normal or malicious and compare how the models perform on that task.
    implemented:
      - Examined class distributions and preprocessed a dataset containing 2,522,362 records and 70 columns.
      - Compared logistic regression, random forest and XGBoost using F1 score and area under the precision–recall curve (PR-AUC).
    documentedResults:
      - The project reports an F1 score of 0.99697 and PR-AUC of 0.99977 for random forest in its CIC-IDS2017 evaluation.
    limitations:
      - The available results are specific to the documented dataset evaluation. The data split, F1 averaging method and external validation are unspecified.
  tr:
    title: Ağ Saldırısı Tespiti
    summary: CIC-IDS2017 veri setindeki normal ve saldırı içeren trafiği sınıflandırmak için makine öğrenmesi modellerini karşılaştıran akademik proje.
    type: Akademik makine öğrenmesi projesi
    objective: CIC-IDS2017 ağ trafiğini normal veya saldırı içeren trafik olarak sınıflandırmak ve modellerin bu görevdeki performansını karşılaştırmak.
    implemented:
      - 2.522.362 kayıt ve 70 sütun içeren veri setinin sınıf dağılımı incelendi ve veriler ön işlemden geçirildi.
      - Lojistik regresyon, rastgele orman ve XGBoost, F1 skoru ve kesinlik–duyarlılık eğrisi altındaki alanla (PR-AUC) karşılaştırıldı.
    documentedResults:
      - Projenin CIC-IDS2017 değerlendirmesinde rastgele orman için F1 skoru 0,99697 ve PR-AUC 0,99977 olarak bildirildi.
    limitations:
      - Sonuçlar belgelenen veri seti değerlendirmesiyle sınırlı. Veri bölme yöntemi, F1 ortalama türü ve dış doğrulama belirtilmemiş.
---
