from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('upload_data/', views.upload_data, name='upload_data'),
]