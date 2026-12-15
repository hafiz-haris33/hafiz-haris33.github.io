// Add a project by copying a row. Fields: title, category, summary, details, tools, repository, illustration.
const projects=[
["Stack Overflow Developer Survey Analysis", "Analytics & BI", "I compared the tools developers use with those they want to learn, starting with 65,457 survey records from 185 countries.", "I used Python and SQL to remove duplicates, handle missing values and explore compensation, demographics, language use and database preferences. I analyzed hiring demand separately using job postings collected through a REST API and web scraping.", "Python · SQL · pandas · NumPy · SQLite · Matplotlib · Seaborn · Requests · Beautiful Soup · Excel · PowerPoint", "IBM-Data-Analyst-Capstone-Project", "survey"],
["Falcon 9 landing prediction","Data science","Can launch data predict whether a rocket booster will land successfully?","For my IBM capstone, I explored launch sites, payloads and orbits using SQL, maps and an interactive dashboard. In the historical data, 60 of 90 launches had successful landings. The classification experiment reached 83.33% test accuracy.","Python · SQL · Folium · Dash · scikit-learn","SpaceX-Falcon9-Landing-Prediction","orbit"],
["LangGraph outreach agent","Agents","An AI workflow that researches businesses and drafts tailored emails.","I connected business search, website review and email drafting in LangGraph. A demo mode lets me show the workflow without sending mail. The live version sent messages successfully, though few recipients replied.","Python · LangGraph · Groq · FastAPI · Streamlit · BeautifulSoup · APScheduler","LangGraph-Cold-Email-Agent","graph"],
["Diabetes prediction API","AI & ML","A comparison of five classifiers served through FastAPI.","I cleaned the data and compared logistic regression, SVM, decision trees, random forests and KNN. The decision tree reached 98.68% accuracy on the assignment’s 30% test split. I saved it for inference through an API. This was a classroom experiment without clinical validation.","Python · FastAPI · Machine learning","Diabetes_Predction","pulse"],
["Global banks pipeline","Engineering","Quarterly market values for ten banks in four currencies.","I extracted the ten largest banks by market capitalization, converted USD values into GBP, EUR and INR, and wrote the results to CSV and SQLite. The pipeline logs each step so I can review quarterly runs.","Python · pandas · BeautifulSoup · SQLite","ETL-LARGEST-BANKS-PROJECT"],
["Text summarization","AI & ML","Two approaches to condensing long articles and reports.","During my internship I compared extracting sentences from a document with generating a shorter version using transformer models. I used ROUGE to evaluate the summaries.","PyTorch · Hugging Face · spaCy · ROUGE","Text-Summarization"],
["Card fraud detection","Data science","Finding rare fraudulent transactions in imbalanced data.","I explored Kaggle’s credit card fraud dataset and used SMOTE to address the imbalance between ordinary and fraudulent transactions during model training.","Python · scikit-learn · imbalanced-learn","Fraud-Detection-System"],
["California housing app","Data science","An interactive estimate of district-level median home values.","I prepared the California Housing dataset, engineered features, compared regression models and connected a saved model to Streamlit.","XGBoost · pandas · Streamlit · Joblib","house-price-prediction-app"],
["GDP data pipeline","Engineering","A repeatable workflow for comparing national economies.","I extracted country GDP figures from an archived table, standardized the values and stored them in SQLite and CSV. A query returns economies above $100 billion. Each step has a timestamped log.","Python · Requests · BeautifulSoup · SQLite","ETL-GDP-DATA-PROJECT"],
["Pinterest automation","Agents","A workflow from product selection to a published pin.","I built a Python workflow to select products, prepare the details for a pin and publish the result to Pinterest.","LangGraph · Groq · Gemini",""],
["Heart disease classification","AI & ML","An internship project using tabular health data.","I preprocessed medical attributes and trained classifiers to explore patterns associated with heart disease. This is an educational model without clinical validation.","Python · pandas · scikit-learn","Heart_Disease_Prediction_App"],
["Boston housing analysis","Data science","A statistical exploration of historical housing prices.","I used exploratory plots and statistical analysis to study associations between neighborhood characteristics and house values.","Python · Statistics · Visualization","Statistical-Analysis-of-Boston-Housing-Dataset"],
["Python data collection","Engineering","Web scraping for a data science course project.","I collected data from web pages and prepared it for analysis as the final project in my Python and SQL coursework.","Python · Web scraping","Python_Project_for_DataScience"],
["Iris classifier","AI & ML","An interactive introduction to species classification.","I connected a trained classifier to a Streamlit interface. Users enter flower measurements to see the predicted iris species.","Streamlit · scikit-learn","iris_app"],
]
const certificates=[
["IBM Data Science Professional Certificate","IBM","Dec 2026","J6OV6KXAKDMG","8A","professional-cert"],
["Data Engineering Foundations","IBM","Aug 2025","A6GST2DET4TI","9E","specialization"],
["Data Science Fundamentals with Python and SQL","IBM","Aug 2025","U5D4U563DB5P","93","specialization"],
["AI For Everyone","DeepLearning.AI","Jul 2025","ZH9YLC1UPGUX","72",""]
]

// Campus and community records, grouped for the certificate viewer.
const awardGroups = [
 [['showcase','iTECHSPIRE 3','Certificate of Participation · 1 July 2026']],
 [['sports','Departmental Sports Week','Certificate of Appreciation · 24 May 2024'],
  ['cricket','Cricket tournament','Certificate of Recognition · 19 May 2026'],
  ['farewell','Graduating class farewell','Certificate of Excellence · 11 June 2026']],
 [['sweet-home','Pakistan Sweet Home Blood Bank','Voluntary blood donation · 2024'],
  ['jamila','Jamila Sultana Foundation','Voluntary blood donation · 2024'],
  ['pims','PIMS Islamabad','Blood Transfusion Services · 2026']]
]
