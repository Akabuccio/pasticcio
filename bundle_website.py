import os
import base64
import re

HTML_FILE = 'index.html'
CSS_FILE = 'css/style.css'
JS_FILE = 'js/main.js'
OUTPUT_FILE = 'pasticcio_ferrarese_preview.html'

def get_base64_image(image_path):
    try:
        with open(image_path, 'rb') as img_file:
            return base64.b64encode(img_file.read()).decode('utf-8')
    except FileNotFoundError:
        print(f"Warning: Image not found: {image_path}")
        return ""

def bundle_css(css_content, base_path):
    def replace_url(match):
        url = match.group(1).strip("'").strip('"')
        if url.startswith('data:'):
            return match.group(0)
        
        # Resolve path relative to CSS file location
        # CSS is in css/, images are in ../images/ -> resolve to images/
        # url('../images/x.jpg') -> file path: base_path/css/../images/x.jpg
        full_path = os.path.normpath(os.path.join(base_path, 'css', url))
        
        if os.path.exists(full_path):
            ext = os.path.splitext(full_path)[1].lower().replace('.', '')
            if ext == 'jpg': ext = 'jpeg'
            b64 = get_base64_image(full_path)
            return f"url('data:image/{ext};base64,{b64}')"
        return match.group(0)

    # Regex for url('...')
    return re.sub(r"url\(([^)]+)\)", replace_url, css_content)

def main():
    base_path = os.getcwd()
    
    print(f"Reading {HTML_FILE}...")
    with open(HTML_FILE, 'r', encoding='utf-8') as f:
        html_content = f.read()

    print(f"Reading {CSS_FILE}...")
    with open(CSS_FILE, 'r', encoding='utf-8') as f:
        css_content = f.read()
    
    print("Processing CSS images...")
    css_content = bundle_css(css_content, base_path)

    print(f"Reading {JS_FILE}...")
    with open(JS_FILE, 'r', encoding='utf-8') as f:
        js_content = f.read()

    # Inject CSS
    print("Injecting CSS...")
    html_content = html_content.replace('<link rel="stylesheet" href="css/style.css">', f'<style>{css_content}</style>')

    # Inject JS
    print("Injecting JS...")
    html_content = html_content.replace('<script src="js/main.js"></script>', f'<script>{js_content}</script>')

    print(f"Writing to {OUTPUT_FILE}...")
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(html_content)

    print("Done!")

if __name__ == "__main__":
    main()
