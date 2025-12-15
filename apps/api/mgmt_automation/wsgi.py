"""
WSGI config for mgmt-automation project.

It exposes the WSGI callable as a module-level variable named ``application``.

"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "mgmt-automation.settings.production")

application = get_wsgi_application()
