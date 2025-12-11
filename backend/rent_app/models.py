from django.db import models


class OwnerProfile(models.Model):
    name = models.CharField(max_length=250)
    username = models.CharField(max_length=250)
    email = models.EmailField(unique=True)
    phone_number = models.CharField(max_length=15)
    address = models.TextField()
    password = models.CharField(max_length=260)

    is_approved = models.BooleanField(default=False)

    def __str__(self):
        return self.username

class Car_Details(models.Model):
    owner = models.ForeignKey(OwnerProfile, on_delete=models.CASCADE,related_name='cars')
    brand = models.CharField(max_length=180)
    model = models.CharField(max_length=180)
    image = models.ImageField(blank=True,upload_to='cars')
    color = models.CharField(max_length=100)
    seats = models.IntegerField()
    year = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.brand} - {self.model}"
    
class Customer(models.Model):
    name = models.CharField(max_length=250)
    car = models.ForeignKey(Car_Details,on_delete=models.CASCADE,related_name='bookings')
    cust_name = models.CharField(max_length=180)
    email = models.EmailField(unique=True)
    place = models.TextField()
    phone = models.CharField(max_length=12)
    
    cpass = models.CharField(max_length=105)

    def __str__(self):
        return self.cust_name
    

