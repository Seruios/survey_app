from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from .models import Survey

class SurveyTestCase(TestCase):
    def setUp(self):
        # Эта функция запускается перед каждым тестом, здесь мы создаем тестовые данные в виртуальной базе данных.
        self.client = APIClient()
        self.survey = Survey.objects.create(
            title="Тестовый опрос",
            description="Описание тестового опроса",
            is_active=True
        )

    def test_survey_creation(self):
        # Проверяем, что опрос действительно создался в базе
        self.assertEqual(Survey.objects.count(), 1)
        self.assertEqual(self.survey.title, "Тестовый опрос")

    def test_get_surveys_list(self):
        # Проверяем, что API эндпоинт отдает 200 OK и наш опрос есть в списке
        url = reverse('survey-list') # Берем URL по его имени
        response = self.client.get(url)
        
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], "Тестовый опрос")