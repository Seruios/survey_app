import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
    it('Отрисовывает главный заголовок платформы', () => {
        render(<App />);
        
        // Ищем на экране текст (без учета регистра)
        const headingElement = screen.getByText(/Платформа Опросов/i);
        
        // Проверяем, что элемент действительно есть в документе
        expect(headingElement).not.toBeNull();
    });
});