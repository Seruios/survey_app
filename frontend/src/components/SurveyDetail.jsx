import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

function SurveyDetail() {
    const { id } = useParams();
    const [survey, setSurvey] = useState(null);
    const [loading, setLoading] = useState(true);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        api.get(`surveys/${id}/`)
            .then(response => {
                setSurvey(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Ошибка при загрузке:", error);
                setLoading(false);
            });
    }, [id]);

    const handleChange = (questionId, type, value, checked) => {
        setAnswers(prev => {
            const newAnswers = { ...prev };
            
            if (type === 'RADIO') {
                newAnswers[questionId] = { choice_id: value };
            } else if (type === 'TEXT') {
                newAnswers[questionId] = { text_answer: value };
            } else if (type === 'CHECKBOX') {
                if (!newAnswers[questionId]) newAnswers[questionId] = [];
                if (checked) {
                    newAnswers[questionId] = [...newAnswers[questionId], value];
                } else {
                    newAnswers[questionId] = newAnswers[questionId].filter(v => v !== value);
                }
            }
            return newAnswers;
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formattedAnswers = [];

        for (const [qId, ans] of Object.entries(answers)) {
            if (Array.isArray(ans)) {
                ans.forEach(choiceId => {
                    formattedAnswers.push({ question_id: parseInt(qId), choice_id: choiceId });
                });
            } else {
                formattedAnswers.push({ question_id: parseInt(qId), ...ans });
            }
        }

        api.post(`surveys/${id}/submit/`, { answers: formattedAnswers })
            .then(() => setSubmitted(true))
            .catch(error => alert("Произошла ошибка при отправке результатов!"));
    };

    if (loading) return <h2>Загрузка опроса...</h2>;
    if (!survey) return <h2>Опрос не найден</h2>;

    if (submitted) {
        return (
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <h2 style={{ color: 'green' }}>Спасибо за ваши ответы!</h2>
                <Link to="/">
                    <button style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}>
                        Вернуться к списку опросов
                    </button>
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h2>{survey.title}</h2>
            <p>{survey.description}</p>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px', marginTop: '30px' }}>
                {survey.questions.map(q => (
                    <div key={q.id} style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9' }}>
                        <p style={{ margin: '0 0 10px 0' }}><strong>{q.text}</strong></p>
                        
                        {q.question_type === 'TEXT' && (
                            <textarea 
                                rows="3" 
                                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                                onChange={(e) => handleChange(q.id, 'TEXT', e.target.value)}
                                required
                            />
                        )}

                        {(q.question_type === 'RADIO' || q.question_type === 'CHECKBOX') && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {q.choices.map(c => (
                                    <label key={c.id} style={{ cursor: 'pointer' }}>
                                        <input 
                                            type={q.question_type === 'RADIO' ? 'radio' : 'checkbox'}
                                            name={`question_${q.id}`}
                                            value={c.id}
                                            onChange={(e) => handleChange(q.id, q.question_type, c.id, e.target.checked)}
                                            required={q.question_type === 'RADIO'} 
                                            style={{ marginRight: '8px' }}
                                        />
                                        {c.text}
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                
                <button type="submit" style={{ padding: '12px', fontSize: '16px', background: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Отправить результаты
                </button>
            </form>
        </div>
    );
}

export default SurveyDetail;