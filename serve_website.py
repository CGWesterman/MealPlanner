#!/usr/bin/env python3
"""
Simple HTTP server to serve the meal planner website locally.
"""

import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

def serve_website(port=8000):
    """Serve the meal planner website on the specified port."""
    
    # Change to the directory containing the website files
    website_dir = Path(__file__).parent
    os.chdir(website_dir)
    
    # Create HTTP server
    handler = http.server.SimpleHTTPRequestHandler
    
    with socketserver.TCPServer(("", port), handler) as httpd:
        print(f"🍽️  Meal Planner Website Server")
        print(f"📁 Serving from: {website_dir}")
        print(f"🌐 URL: http://localhost:{port}/meal_planner.html")
        print(f"⏹️  Press Ctrl+C to stop the server")
        print("-" * 50)
        
        # Open browser automatically
        webbrowser.open(f"http://localhost:{port}/meal_planner.html")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped.")
            httpd.shutdown()

if __name__ == "__main__":
    serve_website()


