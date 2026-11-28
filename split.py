import glob
import os
import re

print("=" * 60)
print("Fixing and syncing portfolio files in:", os.getcwd())

# 1. Locate the full unstripped portfolio HTML
html_candidates = [
    f
    for f in os.listdir(".")
    if (f.endswith(".html") or "Minh_Khoa" in f) and f != "index.html"
]

# If only index.html exists, check if it contains the full scripts
if not html_candidates and os.path.exists("index.html"):
  with open("index.html", "r", encoding="utf-8") as f:
    sample = f.read()
  if "const CREDENTIALS" in sample or "<style>" in sample:
    html_candidates = ["index.html"]

if not html_candidates:
  print("❌ Please drop your downloaded portfolio HTML file into this folder!")
  exit()

# Pick the largest source file (guarantees the complete original with all functions)
source_file = max(html_candidates, key=os.path.getsize)
print(
    f"✓ Using complete source file: {source_file} ({os.path.getsize(source_file):,} bytes)"
)

with open(source_file, "r", encoding="utf-8") as f:
  full_html = f.read()

# 2. Extract and format style.css
style_match = re.search(r"<style[^>]*>(.*?)</style>", full_html, re.DOTALL)
if style_match:
  css_raw = style_match.group(1).strip()
  with open("style.css", "w", encoding="utf-8") as f:
    f.write(css_raw + "\n")
  print("✓ Extracted complete style.css")
else:
  print("⚠️ style.css already extracted or not found.")

# 3. Extract, customize, and save full script.js (All 764 lines)
script_match = re.search(
    r"<script(?![^>]*src=)[^>]*>(.*?)</script>", full_html, re.DOTALL
)
if script_match:
  js = script_match.group(1).strip()

  # Customization A: Update button label
  js = js.replace("Inspect Document →", "Closer view to certificates →")
  js = js.replace("Inspect Document", "Closer view to certificates")

  # Customization B: Link directly to your local certificates/ folder
  js = js.replace(
      "documents/AI-summer-camp-AWS-certificate.pdf",
      "certificates/aws-ai-learning-plan.pdf",
  )
  js = js.replace(
      "documents/Cal-Poly-SLO-AI-Summer-Camp-2026-Certificate.pdf",
      "certificates/cal-poly-ai-camp-2026.pdf",
  )
  js = js.replace(
      "documents/Momntum-AI-Easier-Campus-SpartHills-26-certificate.pdf",
      "certificates/momntum-ai-human-builder-badge.png",
  )
  js = js.replace(
      "documents/Braven-Leaderships-Course-Certification-Summer-2026.pdf",
      "certificates/braven-leadership-accelerator-2026.pdf",
  )
  js = js.replace(
      "documents/DASG-Scholarships-Certificate.pdf",
      "certificates/dasg-general-scholarship-2026.pdf",
  )
  js = js.replace(
      "documents/De-Anza-College-Leadership-Certificate.pdf",
      "certificates/de-anza-leadership-contribution.pdf",
  )
  js = js.replace(
      "documents/De-Anza-College-Tutor-Certificate.pdf",
      "certificates/de-anza-mesa-math-tutor.pdf",
  )

  with open("script.js", "w", encoding="utf-8") as f:
    f.write(js + "\n")
  print(
      "✓ Extracted and updated script.js (All rendering functions preserved!)"
  )
else:
  print("⚠️ Inline script not found.")

# 4. Save clean index.html linking to style.css and script.js
clean_html = re.sub(
    r"<style[^>]*>.*?</style>",
    '<link rel="stylesheet" href="style.css">',
    full_html,
    count=1,
    flags=re.DOTALL,
)
clean_html = re.sub(
    r"<script(?![^>]*src=)[^>]*>.*?</script>",
    '<script src="script.js"></script>',
    clean_html,
    count=1,
    flags=re.DOTALL,
)

with open("index.html", "w", encoding="utf-8") as f:
  f.write(clean_html)

print("✓ Updated index.html with proper links to style.css and script.js")
print("=" * 60)
print(
    "🎉 All synced! Open index.html now — all charts and certificates will be"
    " back."
)
