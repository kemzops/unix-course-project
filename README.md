# unix-course-project
NNU Unix Course Project — Word Synonym Finder

A simple web application that stores a database of words and their synonyms, provides a GUI to search for any word, and returns its synonyms.

## Team
- Frontend / GUI
- Backend / Database

## API Contract (Backend)
- `GET /api/synonyms?word=<word>`
  Returns JSON:
  ```json
  {
    "word": "happy",
    "found": true,
    "synonyms": ["joyful", "cheerful", "glad"]
  }