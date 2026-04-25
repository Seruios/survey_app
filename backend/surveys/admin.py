from django.contrib import admin
from .models import Survey, Question, Choice, SurveySubmission, Answer

class ChoiceInline(admin.TabularInline):
    model = Choice
    extra = 1 

class QuestionInline(admin.StackedInline):
    model = Question
    extra = 1

@admin.register(Survey)
class SurveyAdmin(admin.ModelAdmin):
    list_display = ('title', 'is_active', 'created_at')
    list_filter = ('is_active',)
    search_fields = ('title',)
    inlines = [QuestionInline]

@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
    list_display = ('text', 'survey', 'question_type')
    list_filter = ('survey', 'question_type')
    inlines = [ChoiceInline]

class AnswerInline(admin.TabularInline):
    model = Answer
    extra = 0
    readonly_fields = ('question', 'selected_choice', 'text_answer')
    can_delete = False

@admin.register(SurveySubmission)
class SurveySubmissionAdmin(admin.ModelAdmin):
    list_display = ('survey', 'created_at')
    list_filter = ('survey', 'created_at')
    inlines = [AnswerInline]
    readonly_fields = ('survey', 'created_at')