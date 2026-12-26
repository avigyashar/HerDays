-- Review before running. Safe to re-run: names already in the table are skipped.
INSERT INTO symptoms (name_en, name_ne, category) VALUES
  ('Cramps', 'पेट दुख्ने', 'symptom'),
  ('Headache', 'टाउको दुख्ने', 'symptom'),
  ('Back pain', 'ढाड दुख्ने', 'symptom'),
  ('Breast tenderness', 'स्तन दुख्ने', 'symptom'),
  ('Bloating', 'पेट फुल्ने', 'symptom'),
  ('Fatigue', 'थकान', 'symptom'),
  ('Nausea', 'वाकवाकी', 'symptom'),
  ('Acne', 'डन्डीफोर', 'symptom'),
  ('Calm', 'शान्त', 'mood'),
  ('Happy', 'खुसी', 'mood'),
  ('Low', 'उदास', 'mood'),
  ('Anxious', 'चिन्तित', 'mood'),
  ('Irritable', 'झर्को लाग्ने', 'mood')
ON CONFLICT (name_en) DO NOTHING;
