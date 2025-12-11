from django.contrib import admin
from .models import OwnerProfile,Car_Details,Customer


# Register your models here.

class OwnerProfileAdmin(admin.ModelAdmin):
    list_display = ("id","name","username","email","phone_number","address","password")
    search_fields = ("username",)


class CarAdmin(admin.ModelAdmin):
    list_display = ("id","owner","brand","model","color","seats","year","price")
    search_fields =("brand","model","price","owner__username")
    list_filter = ("seats","year","color")

class CustomerAdmin(admin.ModelAdmin):
    list_display = ("id","cust_name","place","phone","cpass","car")
    search_fields = ("cust_name",)
    list_filter = ("place",)

admin.site.register(OwnerProfile,OwnerProfileAdmin)
admin.site.register(Car_Details,CarAdmin)
admin.site.register(Customer,CustomerAdmin)