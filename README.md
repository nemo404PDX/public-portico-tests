# Portico public test fixture

Safe, synthetic HTML/CSS/JavaScript/JSON/SVG for testing Portico's read-only GitHub import. It contains no secrets or third-party requests.

Import settings:

- URL: https://github.com/nemo404PDX/public-portico-tests
- Ref: master (or leave blank)
- Web root: .
- Entry: index.html

Expected: purple card, SVG mark, module and JSON success messages, fixture v1, working click counter, nested page and Back link. The version marker can be changed in a later commit to exercise direct refresh. No builds, dependencies or network requests are needed after import.
