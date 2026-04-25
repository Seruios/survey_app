from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Survey, Question, Choice, SurveySubmission, Answer
from .serializers import SurveySerializer

class SurveyListView(generics.ListAPIView):
    queryset = Survey.objects.filter(is_active=True)
    serializer_class = SurveySerializer

class SurveyDetailView(generics.RetrieveAPIView):
    queryset = Survey.objects.filter(is_active=True)
    serializer_class = SurveySerializer

class SubmitSurveyView(APIView):
    def post(self, request, pk):
        try:
            survey = Survey.objects.get(pk=pk, is_active=True)
        except Survey.DoesNotExist:
            return Response({"error": "Опрос не найден"}, status=status.HTTP_404_NOT_FOUND)

        submission = SurveySubmission.objects.create(survey=survey)
        
        answers_data = request.data.get('answers', [])
        
        for ans in answers_data:
            question = Question.objects.get(id=ans['question_id'])
            choice_id = ans.get('choice_id')
            choice = Choice.objects.get(id=choice_id) if choice_id else None
            
            Answer.objects.create(
                submission=submission,
                question=question,
                selected_choice=choice,
                text_answer=ans.get('text_answer', '')
            )

        return Response({"message": "Ответы успешно сохранены!"}, status=status.HTTP_201_CREATED)

class SurveyStatsView(APIView):
    def get(self, request, pk):
        try:
            survey = Survey.objects.get(pk=pk, is_active=True)
        except Survey.DoesNotExist:
            return Response({"error": "Опрос не найден"}, status=status.HTTP_404_NOT_FOUND)

        # Считаем общее количество прохождений
        total_submissions = SurveySubmission.objects.filter(survey=survey).count()
        
        questions_data = []
        # Проходимся только по вопросам с выбором вариантов
        for q in survey.questions.filter(question_type__in=['RADIO', 'CHECKBOX']):
            choices_data = []
            for c in q.choices.all():
                # Считаем, сколько раз выбрали конкретно этот вариант
                votes = Answer.objects.filter(question=q, selected_choice=c).count()
                choices_data.append({"name": c.text, "votes": votes})
            
            questions_data.append({
                "id": q.id,
                "text": q.text,
                "choices": choices_data
            })

        return Response({
            "title": survey.title,
            "total_submissions": total_submissions,
            "questions": questions_data
        })