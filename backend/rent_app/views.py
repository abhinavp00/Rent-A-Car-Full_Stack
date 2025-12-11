from rest_framework import viewsets
from .serializer import OwnerSerializers, CarSerializers, CustSerializers
from .models import OwnerProfile, Car_Details, Customer
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.response import Response
from .permissions import IsOwnerUser, IsCustUSer
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework import serializers


class OwnerViewSet(viewsets.ModelViewSet):
    queryset = OwnerProfile.objects.all()
    serializer_class = OwnerSerializers
    permission_classes = [AllowAny]
    

    @action(detail=True, methods=['patch'])    
    def update_status(self, request, pk=None):
        owner = self.get_object()
        owner.is_approved = request.data.get("is_approved", owner.is_approved)
        owner.save()
        return Response(OwnerSerializers(owner).data)

class CarViewSet(viewsets.ModelViewSet):
    queryset = Car_Details.objects.all()
    serializer_class = CarSerializers
    permission_classes = [AllowAny]


    def get_queryset(self):
        return Car_Details.objects.filter(owner__is_approved=True)
 
    def perform_create(self, serializer):
        owner = OwnerProfile.objects.filter(is_approved=True).first()
        if not owner:
            raise serializers.ValidationError("no approved owner Found")
        serializer.save(owner=owner)


class CustViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()      
    serializer_class = CustSerializers
    permission_classes = [AllowAny]

    def get_queryset(self):
        cust_id = self.request.headers.get("Cust-ID")
        if cust_id:
            return Customer.objects.filter(id=cust_id)
        return Customer.objects.all()

    def perform_create(self, serializer):
        serializer.save()   


class OwnerList(APIView):
    def get(self,request):
        owners = OwnerProfile.objects.all()
        serializer = OwnerSerializers(owners,many=True)
        return Response(serializer.data)
    

class UpdateOwnerStatus(APIView):
    def patch(self,request,pk):
        try:
            owner = OwnerProfile.objects.get(id = pk)
        except OwnerProfile.DoesNotExist:
            return Response({"error":"Owner not found"},status=404)
        
        owner.is_approved = request.data.get("is_approved")
        owner.save()
        return Response({"messge":"Status updated"})


class CustomerList(APIView):
    def get(self,request):
        customers = Customer.objects.all()
        serilaizer = CustSerializers(customers, many = True)
        return Response(serilaizer.data)
    
    def delete(self,request,pk):
        try :
            customer =Customer.objects.get(id=pk)
            customer.delete()
            return Response({"message":"Deleted succesfully"})
        except Customer.DoesNotExist:
            return Response({"error":"Not Found"}, status=404)
        

class CarList(APIView):
    def get(self,request):
        cars=Car_Details.objects.all()
        serializer = CarSerializers(cars,many = True)
        return Response(serializer.data)
