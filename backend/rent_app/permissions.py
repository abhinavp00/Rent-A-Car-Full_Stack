from rest_framework.permissions import BasePermission
from .models import OwnerProfile,Customer

class IsOwnerUser(BasePermission):
    def has_permission(self, request, view):
        owner_id = request.headers.get("Owner-ID")
        return owner_id and  OwnerProfile.objects.filter(id=owner_id).exists()
        
class IsCustUSer(BasePermission):
    def has_permission(self, request, view):
        cust_id = request.headers.get("Cust-ID")
        return cust_id and Customer.objects.filter(id=cust_id).exists()