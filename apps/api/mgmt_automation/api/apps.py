from django.apps import AppConfig


class ApiConfig(AppConfig):
    name = "mgmt-automation.api"

    def ready(self):
        # Import authentication extensions to register them with drf-spectacular
        try:
            import mgmt-automation.utils.openapi.auth  # noqa
        except ImportError:
            pass
