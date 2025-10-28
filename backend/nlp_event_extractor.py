import sys
import json
from transformers import pipeline

# Read JSON input from stdin
input_data = sys.stdin.read()
posts = json.loads(input_data)

# Load summarization pipeline
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")
# Load NER pipeline
ner = pipeline("ner", model="dslim/bert-base-NER")

def extract_event(post):
    text = post.get("text", "")
    summary = summarizer(text, max_length=60, min_length=20, do_sample=False)[0]["summary_text"] if text else ""
    # Use NER to extract entities
    entities = ner(text)
    time = ""
    location = ""
    for ent in entities:
        if ent["entity_group"] == "DATE":
            time = ent["word"]
        elif ent["entity_group"] == "LOC":
            location = ent["word"]
    return {
        "title": post.get("title", "Untitled Event"),
        "description": summary,
        "time": post.get("time", time),
        "location": post.get("location", location),
        "imageUrl": post.get("imageUrl", "")
    }

events = [extract_event(post) for post in posts]

# Output JSON to stdout
print(json.dumps(events))