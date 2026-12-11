---
slugs: { en: customer-churn-prediction, tr: musteri-kaybi-tahmini }
status: completed
categories: [data-science-ml]
technologies: [Python, Pandas, NumPy, Matplotlib, Seaborn, scikit-learn, Joblib, Jupyter Notebook, Git]
featured: true
featuredOrder: 1
displayOrder: 1
caseStudyEnabled: true
repositoryLinks:
  - https://github.com/esracinar0/customer-churn-prediction
cardCover:
  src: ../../assets/projects/editorial-covers/customer-churn-prediction.webp
  kind: illustration
  alt:
    en: Illustrated churn analysis dashboard with charts and a confusion matrix.
    tr: Grafikler ve karışıklık matrisi içeren temsili müşteri kaybı analiz paneli.
cover:
  src: ../../assets/projects/customer-churn-confusion-matrix.webp
  kind: analysis-output
  alt:
    en: Confusion matrix for logistic regression at the 0.35 threshold showing 825 retained customers and 268 churned customers correctly classified.
    tr: 0,35 eşikli lojistik regresyonun, kalan 825 ve ayrılan 268 müşteriyi doğru sınıflandırdığını gösteren karışıklık matrisi.
content:
  en:
    title: Customer Churn Prediction
    summary: Analysis of telecom customer churn and comparison of machine learning models that estimate the likelihood of churn.
    type: Individual data science project
    objective: Use data from 7,043 telecom customers to understand which customer groups were more likely to leave and estimate churn risk to inform retention decisions.
    contributions:
      - I cleaned and explored the customer data, engineered features and analyzed churn by tenure, contract type and service use.
      - I compared logistic regression with random forest, tuned model hyperparameters and the decision threshold, and saved the final model.
    implemented:
      - Built a scikit-learn pipeline for data preparation and model training.
      - Reported the final logistic regression classification results at a decision threshold of 0.35.
    documentedResults:
      - Churn was 52.94% among customers in their first six months and 6.61% among customers with 61–72 months of tenure. Customers without technical support had a churn rate of 41.64%.
      - At the 0.35 threshold, the logistic regression confusion matrix corresponds to 77.57% accuracy and 71.66% recall for churn. The project documentation reports a ROC-AUC of 0.8489.
    limitations:
      - The reported results are specific to the dataset used in the project. The available documentation does not specify the data split protocol.
    planned:
      - Validate the model on an independent dataset.
  tr:
    title: Müşteri Kaybı Tahmini
    summary: Telekom müşterilerinin ayrılma örüntülerinin analizi ve ayrılma olasılığını tahmin eden makine öğrenmesi modellerinin karşılaştırılması.
    type: Bireysel veri bilimi projesi
    objective: Telekom sektöründeki 7.043 müşterinin verileriyle hangi müşteri gruplarında ayrılma riskinin daha yüksek olduğunu incelemek ve müşteri tutundurma kararlarını destekleyecek bir tahmin modeli geliştirmek.
    contributions:
      - Müşteri verilerini temizledim, keşifsel analiz yaptım, özellikler türettim ve ayrılmayı müşteri kıdemi, sözleşme türü ve hizmet kullanımına göre inceledim.
      - Lojistik regresyonu rastgele ormanla karşılaştırdım, hiperparametreleri ve karar eşiğini ayarladım ve son modeli kaydettim.
    implemented:
      - Veri hazırlığı ve model eğitimi için scikit-learn ile bir işlem hattı oluşturdum.
      - Son lojistik regresyon modelinin sınıflandırma sonuçlarını 0,35 karar eşiğinde raporladım.
    documentedResults:
      - İlk altı ayındaki müşterilerde ayrılma oranı %52,94, 61–72 aylık müşterilerde %6,61 oldu. Teknik destek almayan müşterilerde bu oran %41,64’tü.
      - Lojistik regresyonun 0,35 eşikli karışıklık matrisi %77,57 doğruluğa ve ayrılan müşteriler için %71,66 duyarlılığa karşılık geliyor. Proje belgelerinde ROC-AUC 0,8489 olarak bildiriliyor.
    limitations:
      - Bildirilen sonuçlar projede kullanılan veri setiyle sınırlı. Mevcut proje belgeleri verilerin nasıl bölündüğünü belirtmiyor.
    planned:
      - Modeli bağımsız bir veri setinde doğrulamak.
---
