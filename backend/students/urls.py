from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    StudentCreateView,
    AcademicInfoCreateView,
    StudentInterestCreateView,
    StudentFuturePlanCreateView,
    StudentAdditionalInfoCreateView,
    StudentAdminViewSet
)

router = DefaultRouter()
router.register(r'admin/students', StudentAdminViewSet, basename='admin-students')

urlpatterns = [
    path('', include(router.urls)),
    path("students/", StudentCreateView.as_view(), name="students"),
    path("academic/", AcademicInfoCreateView.as_view()),
    path("interest/", StudentInterestCreateView.as_view()),
    path("future-plan/", StudentFuturePlanCreateView.as_view()),
    path("additional-info/", StudentAdditionalInfoCreateView.as_view()),
]