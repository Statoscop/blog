#!/usr/bin/env python
# -*- coding: utf-8 -*- #

AUTHOR = 'Statoscop'
SITENAME = 'Le blog'
SITEURL = ''

PATH = 'content'
STATIC_PATHS = ['images', 'extra/CNAME'] #'static',
EXTRA_PATH_METADATA = {'extra/CNAME': {'path': 'CNAME'},}

TIMEZONE = 'Europe/Paris'

DEFAULT_LANG = 'fr'

# Feed generation is usually not desired when developing
FEED_ALL_ATOM = None
CATEGORY_FEED_ATOM = None
TRANSLATION_FEED_ATOM = None
AUTHOR_FEED_ATOM = None
AUTHOR_FEED_RSS = None

# Blogroll
LINKS = (('Pelican', 'https://getpelican.com/'),
         ('Python.org', 'https://www.python.org/'),
         ('Jinja2', 'https://palletsprojects.com/p/jinja/'),
         ('You can modify those links in your config file', '#'),)

# Social widget
SOCIAL = (('You can add links in your config file', '#'),
          ('Another social link', '#'),)

DEFAULT_PAGINATION = 12

# Dates affichées « 23 janvier 2026 »
DEFAULT_DATE_FORMAT = '%-d %B %Y'

# Uncomment following line if you want document-relative URLs when developing
#RELATIVE_URLS = True

THEME = 'themes/statoscop'
THEME_STATIC_DIR = 'themes/statoscop/static' 

MARKDOWN = {
  'extension_configs': {
    'markdown.extensions.toc': {'title': 'Table of contents:'},
    'markdown.extensions.codehilite': {'css_class': 'highlight'},
    'markdown.extensions.extra': {},
    'markdown.extensions.meta': {},
  },
  'output_format': 'html5',
}

COLOR_SCHEME_CSS = 'github.css'

PLUGIN_PATHS = ['pelican-plugins']
PLUGINS = ['render_math', 'sitemap', 'more_categories'] #'extract_toc'

MARKDOWN = {
    'extension_configs': {
        # Needed for code syntax highlighting
        'markdown.extensions.codehilite': {
            'css_class': 'highlight'
        },
        'markdown.extensions.extra': {},
        'markdown.extensions.meta': {},
        # This is for enabling the TOC generation
        'markdown.extensions.toc': {
            'title': 'Dans cet article',
        },
    },
    
  'output_format': 'html5',
}


SITEMAP = {
    "format": "xml",
    "priorities": {
        "articles": 0.5,
        "indexes": 0.5,
        "pages": 0.5
    },
    "changefreqs": {
        "articles": "monthly",
        "indexes": "daily",
        "pages": "monthly"
    }
}



