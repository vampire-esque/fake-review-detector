import streamlit as st
import joblib

st.set_page_config(page_title="Fake Review Detector", page_icon="🕵️‍♂️")

st.title("🕵️ Fake Review Detector")
st.write("Paste a review text and check if it looks **Fake** or **Genuine**.")

# Load model
model = joblib.load("models/model.joblib")

review = st.text_area("Enter Review Text:", height=150)

if st.button("Check Review"):
    if len(review.strip()) < 10:
        st.warning("Review too short. Please enter a proper review.")
    else:
        pred = model.predict([review])[0]
        if pred == 1:
            st.error("🚨 Fake Review Detected")
        else:
            st.success("✅ Genuine Review")
