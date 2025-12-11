from rest_framework import serializers
from .models import OwnerProfile,Car_Details,Customer
from django.contrib.auth.hashers import make_password

class OwnerSerializers(serializers.ModelSerializer):
    class Meta:
        model = OwnerProfile
        fields = '__all__'

class CarSerializers(serializers.ModelSerializer):
    owner_name = serializers.CharField(source = "owner.username",read_only=True)
    owner = serializers.PrimaryKeyRelatedField(read_only=True)
    owner_is_approved = serializers.BooleanField(source='owner.is_approved',read_only=True)
    class Meta:
        model = Car_Details
        fields = '__all__'


class CustSerializers(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = '__all__'
        extra_kwargs = {
            'password': {'write_only': True}
        }

    
    def validate_password(self, value):
        return make_password(value)

   
    def validate_phone(self, value):
        if len(value) != 10:
            raise serializers.ValidationError("Phone number must be exactly 10 digits")
        if not value.isdigit():
            raise serializers.ValidationError("Phone must contain only digits")
        return value

    
    def validate_email(self, value):
        customer_id = self.instance.id if self.instance else None

        if Customer.objects.filter(email=value).exclude(id=customer_id).exists():
            raise serializers.ValidationError("Email already registered")
        return value
