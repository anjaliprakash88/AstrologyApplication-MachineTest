from rest_framework import serializers
from .models import BirthDetails

class BirthDetailsSerializer(serializers.ModelSerializer):
    class Meta:
        model  = BirthDetails
        fields = '__all__'