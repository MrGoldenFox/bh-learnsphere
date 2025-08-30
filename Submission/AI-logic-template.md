# AI Logic — Recommendations & Personalized Learning Path (Template)

## 1. MVP Rule-based
- Inputs: enrolled courses, finished lessons, tags of viewed courses, popularity.
- Logic: recommend top-N courses sharing tags with completed/in-progress courses; boost by popularity and rating.

Score(course) = 0.6 * TagSimilarity + 0.3 * PopularityNorm + 0.1 * RatingNorm

## 2. Cosine Similarity (Upgrade)
- Build feature vectors per course: one-hot tags + difficulty + avg rating.
- Build user vector: mean of enrolled/completed course vectors.
- Recommend by cosine(user, course).

## 3. Personalized Learning Path
- If quiz score < threshold: recommend remedial lessons (lower level, same tags).
- If high score: unlock advanced lessons (higher level, prerequisite satisfied).

## 4. Data Needed
- Events: views, enroll, complete, quiz scores.
- Periodic job to refresh recommendations -> `reco_cache` collection.
