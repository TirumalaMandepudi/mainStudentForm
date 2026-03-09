from rest_framework import serializers
from .models import Student, AcademicInfo,StudentInterest,StudentFuturePlan,StudentAdditionalInfo



class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'


class AcademicInfoSerializer(serializers.ModelSerializer):

    class Meta:
        model = AcademicInfo
        fields = '__all__'


class StudentInterestSerializer(serializers.ModelSerializer):

    class Meta:
        model = StudentInterest
        fields = '__all__'

class StudentFuturePlanSerializer(serializers.ModelSerializer):

    class Meta:
        model = StudentFuturePlan
        fields = '__all__'

class StudentAdditionalInfoSerializer(serializers.ModelSerializer):

    class Meta:
        model = StudentAdditionalInfo
        fields = '__all__'

class StudentAdminSerializer(serializers.ModelSerializer):
    academic_info = AcademicInfoSerializer(source='academicinfo', read_only=True)
    interest_info = StudentInterestSerializer(source='studentinterest', read_only=True)
    future_plan = StudentFuturePlanSerializer(source='studentfutureplan', read_only=True)
    additional_info = StudentAdditionalInfoSerializer(source='studentadditionalinfo', read_only=True)

    class Meta:
        model = Student
        fields = '__all__'