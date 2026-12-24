from django.contrib import admin
from django.contrib.auth.hashers import make_password
from .models import Customer, Social


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    def save_model(self, request, obj, form, change):
        # A password typed in the admin page is hashed too.
        if 'password' in form.changed_data:
            obj.password= make_password(obj.password)
        super().save_model(request, obj, form, change)

admin.site.register(Social)

