from django.urls import path
from .views import SurveyListView, SurveyDetailView, SubmitSurveyView, SurveyStatsView

urlpatterns = [
    path('surveys/', SurveyListView.as_view(), name='survey-list'),
    path('surveys/<int:pk>/', SurveyDetailView.as_view(), name='survey-detail'),
    path('surveys/<int:pk>/submit/', SubmitSurveyView.as_view(), name='survey-submit'),
    path('surveys/<int:pk>/stats/', SurveyStatsView.as_view(), name='survey-stats'),
]