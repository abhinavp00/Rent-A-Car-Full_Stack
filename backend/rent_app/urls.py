from django.urls import path,include
from django.conf.urls.static import static
from django.conf import settings
from rest_framework.routers import DefaultRouter
from .views import OwnerViewSet,CarViewSet,CustViewSet
from .views import OwnerList,UpdateOwnerStatus,CustomerList,CarList

router = DefaultRouter()
router.register(r'owner',OwnerViewSet)
router.register(r'car',CarViewSet,basename='car')
router.register(r'customer',CustViewSet)

urlpatterns = [

    path("",include(router.urls)),
    path("owner/<int:pk>/update_status/",UpdateOwnerStatus.as_view(),name='update-owner-status'),
    path("customers/",CustomerList.as_view()),
    path("customers/<int:pk>/delete/",CustomerList.as_view()),
    path("cars/",CarList.as_view()),
]

urlpatterns += static(settings.MEDIA_URL,document_root=settings.MEDIA_ROOT)
