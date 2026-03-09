from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Student
from .serializers import (
    StudentSerializer,
    StudentAdminSerializer,
    AcademicInfoSerializer,
    StudentInterestSerializer,
    StudentFuturePlanSerializer,
    StudentAdditionalInfoSerializer
)


class StudentCreateView(APIView):

    # GET → return all students
    def get(self, request):
        students = Student.objects.all()
        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data)

    # POST → create new student
    def post(self, request):
        serializer = StudentSerializer(data=request.data)

        if serializer.is_valid():
            student = serializer.save()

            return Response(
                {
                    "message": "Student data saved successfully",
                    "student_id": student.id,
                    "data": serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            {
                "message": "Validation Error",
                "errors": serializer.errors
            },
            status=status.HTTP_400_BAD_REQUEST
        )


class AcademicInfoCreateView(APIView):

    def post(self, request):
        serializer = AcademicInfoSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Academic data saved",
                "data": serializer.data
            })

        return Response({
            "message": "Validation Error",
            "errors": serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)


class StudentInterestCreateView(APIView):

    def post(self, request):
        serializer = StudentInterestSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Interest data saved",
                "data": serializer.data
            })

        return Response(serializer.errors, status=400)


class StudentFuturePlanCreateView(APIView):

    def post(self, request):
        serializer = StudentFuturePlanSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Future plan saved",
                "data": serializer.data
            })

        return Response(serializer.errors, status=400)


class StudentAdditionalInfoCreateView(APIView):

    def post(self, request):
        serializer = StudentAdditionalInfoSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()

            return Response({
                "message": "Additional info saved",
                "data": serializer.data
            })

        return Response(serializer.errors, status=400)

from rest_framework import viewsets
from rest_framework.pagination import PageNumberPagination
from django.db.models import Q

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100

class StudentAdminViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all().order_by('-created_at')
    serializer_class = StudentAdminSerializer
    pagination_class = StandardResultsSetPagination

    def get_queryset(self):
        queryset = super().get_queryset()
        
        # Search
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(
                Q(full_name__icontains=search) | 
                Q(email__icontains=search) | 
                Q(mobile__icontains=search)
            )

        # Filters
        full_name = self.request.query_params.get('full_name', None)
        if full_name:
            queryset = queryset.filter(full_name__icontains=full_name)
            
        mobile = self.request.query_params.get('mobile', None)
        if mobile:
            queryset = queryset.filter(mobile__icontains=mobile)
            
        cgpa = self.request.query_params.get('cgpa', None)
        if cgpa:
            queryset = queryset.filter(academicinfo__cgpa__icontains=cgpa)
        department = self.request.query_params.get('department', None)
        if department:
            queryset = queryset.filter(academicinfo__course__icontains=department)
            
        year_of_study = self.request.query_params.get('year_of_study', None)
        if year_of_study:
            queryset = queryset.filter(academicinfo__study_year__icontains=year_of_study)
            
        plan_after_graduation = self.request.query_params.get('plan_after_graduation', None)
        if plan_after_graduation:
            queryset = queryset.filter(studentfutureplan__plan_after_graduation__icontains=plan_after_graduation)
            
        career_goal = self.request.query_params.get('career_goal', None)
        if career_goal:
            queryset = queryset.filter(studentfutureplan__career_goal__icontains=career_goal)
            
        abroad_interest = self.request.query_params.get('abroad_interest', None)
        if abroad_interest:
            queryset = queryset.filter(studentfutureplan__abroad_interest__icontains=abroad_interest)
            
        internship_completed = self.request.query_params.get('internship_completed', None)
        if internship_completed:
            queryset = queryset.filter(studentadditionalinfo__internship_completed__icontains=internship_completed)
            
        internship_interest = self.request.query_params.get('internship_interest', None)
        if internship_interest:
            queryset = queryset.filter(studentadditionalinfo__internship_interest__icontains=internship_interest)
            
        certification = self.request.query_params.get('certification', None)
        if certification:
            queryset = queryset.filter(studentadditionalinfo__certification__icontains=certification)

        return queryset