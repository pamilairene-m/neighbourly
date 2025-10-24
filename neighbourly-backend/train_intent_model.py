# train_intent_model.py
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

# Dataset for ML intent classification
data = [
    # Greetings
    {"text": "Hello", "intent": "greeting"},
    {"text": "Hi", "intent": "greeting"},
    {"text": "Good morning", "intent": "greeting"},
    {"text": "Good afternoon", "intent": "greeting"},
    {"text": "Good evening", "intent": "greeting"},
    {"text": "Good night", "intent": "greeting"},
    {"text": "How are you?", "intent": "greeting"},
    {"text": "I am fine", "intent": "greeting"},
    {"text": "Nice to meet you", "intent": "greeting"},
    {"text": "Welcome", "intent": "greeting"},
    {"text": "Have a nice day", "intent": "greeting"},
    {"text": "مرحبا", "intent": "greeting"},
    {"text": "أهلا", "intent": "greeting"},
    {"text": "صباح الخير", "intent": "greeting"},
    {"text": "مساء الخير", "intent": "greeting"},
    {"text": "تصبح على خير", "intent": "greeting"},
    {"text": "كيف حالك؟", "intent": "greeting"},
    {"text": "أنا بخير", "intent": "greeting"},
    {"text": "تشرفت بلقائك", "intent": "greeting"},
    {"text": "أهلا وسهلا", "intent": "greeting"},
    {"text": "أتمنى لك يوما سعيدا", "intent": "greeting"},

    # Polite expressions
    {"text": "Thank you", "intent": "polite"},
    {"text": "Thanks", "intent": "polite"},
    {"text": "You're welcome", "intent": "polite"},
    {"text": "Please", "intent": "polite"},
    {"text": "Excuse me", "intent": "polite"},
    {"text": "Sorry", "intent": "polite"},
    {"text": "شكرا", "intent": "polite"},
    {"text": "على الرحب والسعة", "intent": "polite"},
    {"text": "من فضلك", "intent": "polite"},
    {"text": "عفوا", "intent": "polite"},
    {"text": "آسف", "intent": "polite"},

    # Personal info
    {"text": "What is your name?", "intent": "personal_info"},
    {"text": "My name is John", "intent": "personal_info"},
    {"text": "Where are you from?", "intent": "personal_info"},
    {"text": "I am from Syria", "intent": "personal_info"},
    {"text": "How old are you?", "intent": "personal_info"},
    {"text": "I am 25 years old", "intent": "personal_info"},
    {"text": "Do you have family here?", "intent": "personal_info"},
    {"text": "Yes, I have family", "intent": "personal_info"},
    {"text": "No, I am alone", "intent": "personal_info"},
    {"text": "ما اسمك؟", "intent": "personal_info"},
    {"text": "اسمي جون", "intent": "personal_info"},
    {"text": "من أين أنت؟", "intent": "personal_info"},
    {"text": "أنا من سوريا", "intent": "personal_info"},
    {"text": "كم عمرك؟", "intent": "personal_info"},
    {"text": "عمري 25 سنة", "intent": "personal_info"},
    {"text": "هل لديك عائلة هنا؟", "intent": "personal_info"},
    {"text": "نعم، لدي عائلة", "intent": "personal_info"},
    {"text": "لا، أنا وحدي", "intent": "personal_info"},

    # Help & emergency
    {"text": "I need help", "intent": "emergency"},
    {"text": "Call the police", "intent": "emergency"},
    {"text": "I am sick", "intent": "emergency"},
    {"text": "I need a doctor", "intent": "emergency"},
    {"text": "Where is the hospital?", "intent": "emergency"},
    {"text": "I am lost", "intent": "emergency"},
    {"text": "Fire!", "intent": "emergency"},
    {"text": "Help!", "intent": "emergency"},
    {"text": "أحتاج إلى المساعدة", "intent": "emergency"},
    {"text": "اتصل بالشرطة", "intent": "emergency"},
    {"text": "أنا مريض", "intent": "emergency"},
    {"text": "أحتاج إلى طبيب", "intent": "emergency"},
    {"text": "أين المستشفى؟", "intent": "emergency"},
    {"text": "لقد ضعت", "intent": "emergency"},
    {"text": "حريق!", "intent": "emergency"},
    {"text": "النجدة!", "intent": "emergency"},

    # Directions & locations
    {"text": "Where is the toilet?", "intent": "directions"},
    {"text": "Where is the bus station?", "intent": "directions"},
    {"text": "Where is the train station?", "intent": "directions"},
    {"text": "Left", "intent": "directions"},
    {"text": "Right", "intent": "directions"},
    {"text": "Straight ahead", "intent": "directions"},
    {"text": "Near", "intent": "directions"},
    {"text": "Far", "intent": "directions"},
    {"text": "How do I get there?", "intent": "directions"},
    {"text": "أين الحمام؟", "intent": "directions"},
    {"text": "أين محطة الحافلات؟", "intent": "directions"},
    {"text": "أين محطة القطار؟", "intent": "directions"},
    {"text": "يسار", "intent": "directions"},
    {"text": "يمين", "intent": "directions"},
    {"text": "إلى الأمام", "intent": "directions"},
    {"text": "قريب", "intent": "directions"},
    {"text": "بعيد", "intent": "directions"},
    {"text": "كيف أصل إلى هناك؟", "intent": "directions"},

    # Food & water
    {"text": "I am hungry", "intent": "food"},
    {"text": "I am thirsty", "intent": "food"},
    {"text": "Where is the food?", "intent": "food"},
    {"text": "Where is water?", "intent": "food"},
    {"text": "I need shelter", "intent": "food"},
    {"text": "Do you have food?", "intent": "food"},
    {"text": "Do you have water?", "intent": "food"},
    {"text": "أنا جائع", "intent": "food"},
    {"text": "أنا عطشان", "intent": "food"},
    {"text": "أين الطعام؟", "intent": "food"},
    {"text": "أين الماء؟", "intent": "food"},
    {"text": "أحتاج إلى مأوى", "intent": "food"},
    {"text": "هل لديك طعام؟", "intent": "food"},
    {"text": "هل لديك ماء؟", "intent": "food"},

    # Medical
    {"text": "I am injured", "intent": "medical"},
    {"text": "I need medicine", "intent": "medical"},
    {"text": "I have a fever", "intent": "medical"},
    {"text": "I have pain here", "intent": "medical"},
    {"text": "I feel sick", "intent": "medical"},
    {"text": "أنا مصاب", "intent": "medical"},
    {"text": "أحتاج إلى دواء", "intent": "medical"},
    {"text": "لدي حمى", "intent": "medical"},
    {"text": "لدي ألم هنا", "intent": "medical"},
    {"text": "أشعر بالمرض", "intent": "medical"},

    # Numbers & time
    {"text": "One", "intent": "numbers"},
    {"text": "Two", "intent": "numbers"},
    {"text": "Three", "intent": "numbers"},
    {"text": "Four", "intent": "numbers"},
    {"text": "Five", "intent": "numbers"},
    {"text": "Six", "intent": "numbers"},
    {"text": "Seven", "intent": "numbers"},
    {"text": "Eight", "intent": "numbers"},
    {"text": "Nine", "intent": "numbers"},
    {"text": "Ten", "intent": "numbers"},
    {"text": "Today", "intent": "numbers"},
    {"text": "Tomorrow", "intent": "numbers"},
    {"text": "Yesterday", "intent": "numbers"},
    {"text": "Now", "intent": "numbers"},
    {"text": "Later", "intent": "numbers"},
    {"text": "واحد", "intent": "numbers"},
    {"text": "اثنان", "intent": "numbers"},
    {"text": "ثلاثة", "intent": "numbers"},
    {"text": "أربعة", "intent": "numbers"},
    {"text": "خمسة", "intent": "numbers"},
    {"text": "ستة", "intent": "numbers"},
    {"text": "سبعة", "intent": "numbers"},
    {"text": "ثمانية", "intent": "numbers"},
    {"text": "تسعة", "intent": "numbers"},
    {"text": "عشرة", "intent": "numbers"},
    {"text": "اليوم", "intent": "numbers"},
    {"text": "غدا", "intent": "numbers"},
    {"text": "أمس", "intent": "numbers"},
    {"text": "الآن", "intent": "numbers"},
    {"text": "لاحقا", "intent": "numbers"},
]

texts = [item["text"] for item in data]
labels = [item["intent"] for item in data]

model = Pipeline([
    ('tfidf', TfidfVectorizer()),
    ('clf', MultinomialNB())
])
model.fit(texts, labels)

with open("intent_model.pkl", "wb") as f:
    pickle.dump(model, f)

print("Intent model trained and saved as intent_model.pkl")
