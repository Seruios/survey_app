from django.db import models

class Survey(models.Model):
    title = models.CharField(max_length=255, verbose_name="Название")
    description = models.TextField(blank=True, verbose_name="Описание")
    is_active = models.BooleanField(default=True, verbose_name="Активен")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата создания")

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "Опрос"
        verbose_name_plural = "Опросы"

class Question(models.Model):
    QUESTION_TYPES = (
        ('RADIO', 'Один вариант (Radio)'),
        ('CHECKBOX', 'Несколько вариантов (Checkbox)'),
        ('TEXT', 'Текстовый ответ'),
    )
    
    survey = models.ForeignKey(Survey, related_name='questions', on_delete=models.CASCADE, verbose_name="Опрос")
    text = models.CharField(max_length=500, verbose_name="Текст вопроса")
    question_type = models.CharField(max_length=15, choices=QUESTION_TYPES, default='RADIO', verbose_name="Тип вопроса")

    def __str__(self):
        return self.text

    class Meta:
        verbose_name = "Вопрос"
        verbose_name_plural = "Вопросы"

class Choice(models.Model):
    question = models.ForeignKey(Question, related_name='choices', on_delete=models.CASCADE, verbose_name="Вопрос")
    text = models.CharField(max_length=255, verbose_name="Текст варианта")

    def __str__(self):
        return f"{self.question.text} - {self.text}"

    class Meta:
        verbose_name = "Вариант ответа"
        verbose_name_plural = "Варианты ответа"

class SurveySubmission(models.Model):
    survey = models.ForeignKey(Survey, related_name='submissions', on_delete=models.CASCADE, verbose_name="Опрос")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата прохождения")

    def __str__(self):
        return f"Прохождение {self.survey.title} от {self.created_at.strftime('%Y-%m-%d %H:%M')}"

    class Meta:
        verbose_name = "Прохождение опроса"
        verbose_name_plural = "Прохождения опросов"

class Answer(models.Model):
    submission = models.ForeignKey(SurveySubmission, related_name='answers', on_delete=models.CASCADE, verbose_name="Прохождение")
    question = models.ForeignKey(Question, on_delete=models.CASCADE, verbose_name="Вопрос")
    selected_choice = models.ForeignKey(Choice, null=True, blank=True, on_delete=models.CASCADE, verbose_name="Выбранный вариант")
    text_answer = models.TextField(blank=True, null=True, verbose_name="Текстовый ответ")

    def __str__(self):
        return f"Ответ на {self.question.text}"

    class Meta:
        verbose_name = "Ответ пользователя"
        verbose_name_plural = "Ответы пользователей"