# Structured data (JSON-LD) – requirement I4

Type **`TouristDestination`** (schema.org) on the Home page in all 3 languages (`index.html`, `index-it.html`, `index-de.html`):
name, description, geo coordinates and the region it belongs to – suitable for a tourism website about a place.
All three blocks parse as valid JSON (checked with Python `json.loads`) and use only schema.org properties
that exist for `TouristDestination` (`name`, `description`, `geo` → `GeoCoordinates`, `containedInPlace` → `AdministrativeArea`).

Validation in the **Schema Markup Validator**: open https://validator.schema.org/ → "Code snippet" → paste the code below →
"Run test". Save a screenshot of the result here as `schema-validator.png`.

```json
{
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  "name": "Livigno",
  "description": "Mountain town in the Italian Alps for summer and winter holidays.",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 46.538,
    "longitude": 10.135
  },
  "containedInPlace": {
    "@type": "AdministrativeArea",
    "name": "Province of Sondrio, Lombardy, Italy"
  }
}
```
