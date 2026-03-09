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
        read_only_fields = ['student']

class StudentInterestSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentInterest
        fields = '__all__'
        read_only_fields = ['student']

class StudentFuturePlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentFuturePlan
        fields = '__all__'
        read_only_fields = ['student']

class StudentAdditionalInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentAdditionalInfo
        fields = '__all__'
        read_only_fields = ['student']

class StudentAdminSerializer(serializers.ModelSerializer):
    academic_info = AcademicInfoSerializer(source='academicinfo', required=False)
    interest_info = StudentInterestSerializer(source='studentinterest', required=False)
    future_plan = StudentFuturePlanSerializer(source='studentfutureplan', required=False)
    additional_info = StudentAdditionalInfoSerializer(source='studentadditionalinfo', required=False)

    class Meta:
        model = Student
        fields = '__all__'

    def update(self, instance, validated_data):
        # Extract nested data
        academic_data = validated_data.pop('academicinfo', None)
        interest_data = validated_data.pop('studentinterest', None)
        future_data = validated_data.pop('studentfutureplan', None)
        additional_data = validated_data.pop('studentadditionalinfo', None)

        # Update main Student instance
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        # Helper function to handle creating or updating nested related fields
        def update_or_create_nested(instance, related_name, data):
            # We get the model class for the related object
            field = getattr(Student, related_name).related.related_model
            # Get the related instance if it exists
            try:
                related_instance = getattr(instance, related_name)
            except getattr(Student, related_name).RelatedObjectDoesNotExist:
                related_instance = None
            except Exception:
                # Fallback for older django versions
                if not hasattr(instance, related_name):
                    related_instance = None
                else:
                    related_instance = getattr(instance, related_name)
                    
            if related_instance:
                # Update existing
                for k, v in data.items():
                    setattr(related_instance, k, v)
                related_instance.save()
            else:
                # Create newly
                data['student'] = instance
                field.objects.create(**data)

        if academic_data is not None:
            update_or_create_nested(instance, 'academicinfo', academic_data)
                
        if interest_data is not None:
            update_or_create_nested(instance, 'studentinterest', interest_data)
                
        if future_data is not None:
            update_or_create_nested(instance, 'studentfutureplan', future_data)
                
        if additional_data is not None:
            update_or_create_nested(instance, 'studentadditionalinfo', additional_data)

        return instance