---
slugs: { en: spacex-falcon-9, tr: spacex-falcon-9-veri-analizi }
status: completed
categories: [data-science-ml]
technologies: [Python, Pandas, NumPy, SQL, SQLite, scikit-learn, Folium, Plotly Dash, Requests, BeautifulSoup]
featured: false
displayOrder: 7
caseStudyEnabled: true
repositoryLinks:
  - https://github.com/esracinar0/ibm-data-science-capstone-spacex
cardCover:
  src: ../../assets/projects/editorial-covers/spacex-falcon-9.webp
  kind: illustration
  alt:
    en: Illustrated Falcon 9 launch analysis dashboard with charts.
    tr: Grafikler içeren temsili Falcon 9 fırlatma analiz paneli.
cover:
  src: ../../assets/projects/spacex-launch-records-dashboard.webp
  kind: screenshot
  alt:
    en: SpaceX launch records dashboard with a launch-site selector and a pie chart of successful launches by site.
    tr: Fırlatma sahası seçicisi ve sahalara göre başarılı fırlatmaları gösteren pasta grafiği içeren SpaceX paneli.
content:
  en:
    title: SpaceX Falcon 9 Data Analysis
    summary: IBM Data Science Capstone analyzing factors associated with successful Falcon 9 first-stage landings and comparing landing-outcome classifiers.
    type: IBM Data Science Capstone
    objective: Examine how launch site, payload mass and orbit relate to successful first-stage landings and compare classifiers for the landing outcome.
    implemented:
      - Collected data from the SpaceX REST API and Wikipedia and prepared it for exploration in Python and SQL.
      - Created Folium maps and a Plotly Dash dashboard with launch-site and payload-range filters.
      - Tuned and compared logistic regression, support vector machines, k-nearest neighbors and decision trees.
    documentedResults:
      - KSC LC-39A stood out for the number of successful missions in the analyzed data.
      - The project reports approximately 83% test accuracy for each of the four classifiers on the test split used.
    limitations:
      - The reported accuracy applies to the documented dataset and split. Similar scores on that split leave generalization to other data open.
  tr:
    title: SpaceX Falcon 9 Veri Analizi
    summary: Başarılı Falcon 9 ilk aşama inişleriyle ilişkili etkenleri inceleyen ve iniş sonucunu tahmin eden modelleri karşılaştıran IBM Data Science bitirme projesi.
    type: IBM Data Science bitirme projesi
    objective: Fırlatma sahası, yük kütlesi ve yörüngenin başarılı ilk aşama inişleriyle ilişkisini incelemek ve iniş sonucunu tahmin eden sınıflandırıcıları karşılaştırmak.
    implemented:
      - SpaceX REST API ve Wikipedia’dan toplanan veriler Python ve SQL ile keşifsel analize hazırlandı.
      - Folium haritaları ve fırlatma sahası ile yük aralığına göre filtrelenebilen Plotly Dash paneli hazırlandı.
      - Lojistik regresyon, destek vektör makineleri, k-en yakın komşu ve karar ağacı modelleri ayarlandı ve karşılaştırıldı.
    documentedResults:
      - İncelenen verilerde KSC LC-39A, başarılı görev sayısıyla öne çıktı.
      - Projede kullanılan test bölümünde dört sınıflandırıcının her biri için yaklaşık %83 doğruluk bildirildi.
    limitations:
      - Bildirilen doğruluk kullanılan veri seti ve test bölümüyle sınırlı. Modellerin başka verilere ne ölçüde genellenebildiği açık.
---
