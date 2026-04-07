from django.db import models

class BirthDetails(models.Model):
    name       = models.CharField(max_length=100)
    dob        = models.DateField()
    birth_time = models.TimeField()
    place      = models.CharField(max_length=255)

    def __str__(self):
        return self.name


class Horoscope(models.Model):
    birth      = models.ForeignKey(BirthDetails, on_delete=models.CASCADE)
    content    = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
