# train_translation_models.py
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
import pickle

# ==============================
# Translation dataset (EN ↔ AR)
# ==============================
translation_data = [
    # Greetings
    {"en": "Hello", "ar": "مرحبا"},
    {"en": "Hi", "ar": "أهلا"},
    {"en": "Good morning", "ar": "صباح الخير"},
    {"en": "Good afternoon", "ar": "مساء الخير"},
    {"en": "Good evening", "ar": "مساء الخير"},
    {"en": "Good night", "ar": "تصبح على خير"},
    {"en": "How are you?", "ar": "كيف حالك؟"},
    {"en": "I am fine", "ar": "أنا بخير"},
    {"en": "Nice to meet you", "ar": "تشرفت بلقائك"},
    {"en": "Welcome", "ar": "أهلا وسهلا"},
    {"en": "Have a nice day", "ar": "أتمنى لك يوما سعيدا"},

    # Polite expressions
    {"en": "Thank you", "ar": "شكرا"},
    {"en": "Thanks", "ar": "شكرا"},
    {"en": "You're welcome", "ar": "على الرحب والسعة"},
    {"en": "Please", "ar": "من فضلك"},
    {"en": "Excuse me", "ar": "عفوا"},
    {"en": "Sorry", "ar": "آسف"},

    # Personal info
    {"en": "What is your name?", "ar": "ما اسمك؟"},
    {"en": "My name is John", "ar": "اسمي جون"},
    {"en": "Where are you from?", "ar": "من أين أنت؟"},
    {"en": "I am from Syria", "ar": "أنا من سوريا"},
    {"en": "How old are you?", "ar": "كم عمرك؟"},
    {"en": "I am 25 years old", "ar": "عمري 25 سنة"},
    {"en": "Do you have family here?", "ar": "هل لديك عائلة هنا؟"},
    {"en": "Yes, I have family", "ar": "نعم، لدي عائلة"},
    {"en": "No, I am alone", "ar": "لا، أنا وحدي"},

    # Help & emergency
    {"en": "I need help", "ar": "أحتاج إلى المساعدة"},
    {"en": "Call the police", "ar": "اتصل بالشرطة"},
    {"en": "I am sick", "ar": "أنا مريض"},
    {"en": "I need a doctor", "ar": "أحتاج إلى طبيب"},
    {"en": "Where is the hospital?", "ar": "أين المستشفى؟"},
    {"en": "I am lost", "ar": "لقد ضعت"},
    {"en": "Fire!", "ar": "حريق!"},
    {"en": "Help!", "ar": "النجدة!"},

    # Directions & locations
    {"en": "Where is the toilet?", "ar": "أين الحمام؟"},
    {"en": "Where is the bus station?", "ar": "أين محطة الحافلات؟"},
    {"en": "Where is the train station?", "ar": "أين محطة القطار؟"},
    {"en": "Left", "ar": "يسار"},
    {"en": "Right", "ar": "يمين"},
    {"en": "Straight ahead", "ar": "إلى الأمام"},
    {"en": "Near", "ar": "قريب"},
    {"en": "Far", "ar": "بعيد"},
    {"en": "How do I get there?", "ar": "كيف أصل إلى هناك؟"},

    # Food & water
    {"en": "I am hungry", "ar": "أنا جائع"},
    {"en": "I am thirsty", "ar": "أنا عطشان"},
    {"en": "Where is the food?", "ar": "أين الطعام؟"},
    {"en": "Where is water?", "ar": "أين الماء؟"},
    {"en": "I need shelter", "ar": "أحتاج إلى مأوى"},
    {"en": "Do you have food?", "ar": "هل لديك طعام؟"},
    {"en": "Do you have water?", "ar": "هل لديك ماء؟"},

    # Medical
    {"en": "I am injured", "ar": "أنا مصاب"},
    {"en": "I need medicine", "ar": "أحتاج إلى دواء"},
    {"en": "I have a fever", "ar": "لدي حمى"},
    {"en": "I have pain here", "ar": "لدي ألم هنا"},
    {"en": "I feel sick", "ar": "أشعر بالمرض"},

    # Numbers & time
    {"en": "One", "ar": "واحد"},
    {"en": "Two", "ar": "اثنان"},
    {"en": "Three", "ar": "ثلاثة"},
    {"en": "Four", "ar": "أربعة"},
    {"en": "Five", "ar": "خمسة"},
    {"en": "Six", "ar": "ستة"},
    {"en": "Seven", "ar": "سبعة"},
    {"en": "Eight", "ar": "ثمانية"},
    {"en": "Nine", "ar": "تسعة"},
    {"en": "Ten", "ar": "عشرة"},
    {"en": "Today", "ar": "اليوم"},
    {"en": "Tomorrow", "ar": "غدا"},
    {"en": "Yesterday", "ar": "أمس"},
    {"en": "Now", "ar": "الآن"},
    {"en": "Later", "ar": "لاحقا"},

    # Yes / No
    {"en": "Yes", "ar": "نعم"},
    {"en": "No", "ar": "لا"},
    {"en": "Maybe", "ar": "ربما"},
    {"en": "I don't know", "ar": "لا أعرف"},
]

# ==================================
# Prepare data for each translation
# ==================================
texts_en = [item["en"] for item in translation_data]
labels_ar = [item["ar"] for item in translation_data]

texts_ar = [item["ar"] for item in translation_data]
labels_en = [item["en"] for item in translation_data]

# ==============================
# Train English → Arabic model
# ==============================
model_en_to_ar = Pipeline([
    ('tfidf', TfidfVectorizer()),
    ('clf', MultinomialNB())
])
model_en_to_ar.fit(texts_en, labels_ar)

with open("translation_model_en_to_ar.pkl", "wb") as f:
    pickle.dump(model_en_to_ar, f)

# ==============================
# Train Arabic → English model
# ==============================
model_ar_to_en = Pipeline([
    ('tfidf', TfidfVectorizer()),
    ('clf', MultinomialNB())
])
model_ar_to_en.fit(texts_ar, labels_en)

with open("translation_model_ar_to_en.pkl", "wb") as f:
    pickle.dump(model_ar_to_en, f)

print("✅ Translation models trained and saved successfully!")
