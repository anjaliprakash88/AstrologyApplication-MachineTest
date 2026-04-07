from rest_framework.views import APIView
from rest_framework.response import Response
from .models import BirthDetails, Horoscope
from .serializers import BirthDetailsSerializer

class HoroscopeAPIView(APIView):

    def post(self, request):
        serializer = BirthDetailsSerializer(data=request.data)

        if serializer.is_valid():
            birth = serializer.save()

            result = f"Hello {birth.name}, today is a lucky day!"

            Horoscope.objects.create(
                birth=birth,
                content=result
            )

            return Response({
                "status": True,
                "horoscope": result
            })

        return Response(serializer.errors)
